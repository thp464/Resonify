import sys
import os
from dotenv import load_dotenv

# ========================================
# CRITICAL: LOAD .ENV FIRST
# Must load BEFORE importing spotifyAPI because it reads env vars immediately
# Check multiple possible .env locations
# ========================================
current_dir = os.path.dirname(os.path.abspath(__file__))  # website/src/data/

# Try different possible .env locations (in order of preference)
possible_env_paths = [
    os.path.join(current_dir, "..", "..", "..", ".env"),  # project root
    os.path.join(current_dir, "..", "..", ".env"),        # website/
    os.path.join(current_dir, "..", ".env"),              # website/src/
    os.path.join(current_dir, ".env")                     # website/src/data/
]

env_loaded = False
for env_path in possible_env_paths:
    if os.path.exists(env_path):
        load_dotenv(env_path)
        print(f" Loaded .env from: {env_path}")
        env_loaded = True
        break

if not env_loaded:
    print(" ERROR: Could not find .env file in any of these locations:")
    for path in possible_env_paths:
        print(f"   ✗ {path}")
    print("\n Please create a .env file with:")
    print("  SPOTIFY_CLIENT_ID=your_id")
    print("  SPOTIFY_CLIENT_SECRET=your_secret")
    print("  DB_USER=your_db_user")
    print("  DB_PASS=your_db_pass")
    print("  DB_NAME=your_db_name")
    sys.exit(1)

# ========================================
# FIX IMPORT PATH
# api folder is at: website/src/api/
# Now we can safely import spotifyAPI
# ========================================
parent_dir = os.path.abspath(os.path.join(current_dir, ".."))  # website/src/
sys.path.insert(0, parent_dir)

from artistName import artist_names
from api.spotifyAPI import get_random_artists, get_access_token, get_artists_followers, get_artist_details
from api.ticketmasterAPI import search_events
from sqlalchemy import create_engine, Table, Column, Integer, String, Boolean, MetaData, insert, text

# .env already loaded above, now just get the variables
db_user = os.environ.get("DB_USER")
db_pass = os.environ.get("DB_PASS")
db_host = os.environ.get("DB_HOST", "127.0.0.1")
db_port = os.environ.get("DB_PORT", 3306)
db_name = os.environ.get("DB_NAME")

# Verify environment variables
if not all([db_user, db_pass, db_name]):
    print(" ERROR: Missing required environment variables!")
    print(f"   DB_USER: {'✓' if db_user else '✗'}")
    print(f"   DB_PASS: {'✓' if db_pass else '✗'}")
    print(f"   DB_NAME: {'✓' if db_name else '✗'}")
    print(f"\nMake sure .env file exists at: {env_path}")
    sys.exit(1)

MAX_POPULARITY = 60

metadata = MetaData()

# SQLAlchemy connection URL
DATABASE_URL = f"mysql+pymysql://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
engine = create_engine(DATABASE_URL, echo=False, future=True)

print("Getting Spotify access token...")
try:
    artist_token = get_access_token()
    print(" Spotify token obtained!")
except Exception as e:
    print(f" Failed to get Spotify token: {e}")
    print("Make sure SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET are in .env")
    sys.exit(1)

# ========================================
# TABLE SCHEMA WITH NEW COLUMNS
# ========================================
artist_table = Table(
    'artist',  
    metadata,         
    Column('artist_id', Integer, primary_key=True, autoincrement=True),
    Column('spotify_id', String(100), unique=True, nullable=False),
    Column('Name', String(255), nullable=False),
    Column('Popularity', Integer),
    Column('Language', String(100)),
    Column('Genre', String(100)),
    Column('Upcoming_Event', Boolean),
    Column('image_url', String(500)),
    Column('spotify_url', String(500)),
    Column('Followers', Integer)
)

# ========================================
# SCRAPE ARTISTS FROM SPOTIFY
# ========================================
filter_artists = []

for artist in artist_names:
    try:
        artist_details = get_artist_details(artist_token, artist)
        item = artist_details['artists']['items'][0]

        if item['popularity'] > MAX_POPULARITY:
            continue

        count_before = len(filter_artists)
        
        # Get image URL
        image_url = None
        if item.get('images') and len(item['images']) > 0:
            image_url = item['images'][0]['url']
        
        # Get Spotify URL
        spotify_url = None
        if item.get('external_urls') and 'spotify' in item['external_urls']:
            spotify_url = item['external_urls']['spotify']

        is_upcoming_events = False
        event_id = None
        event = search_events(keyword=item['name'], classification_name="music", size=1)
        if "_embedded" in event:
            is_upcoming_events = True
            event_id = event['_embedded']['events'][0]['id']
        dict_artist = {
            'spotify_id': item['id'],
            'Name': item['name'],
            'Popularity': item['popularity'],
            'Language': 'English' if any('english' in genre.lower() for genre in item.get('genres', [])) else 'Non-English',
            'Genre': item['genres'][0] if item.get('genres') else None,
            'Upcoming_Event': is_upcoming_events,
            'image_url': image_url,
            'spotify_url': spotify_url,
            'event_id': event_id,
            'Followers': item['followers']['total']
        }
        filter_artists.append(dict_artist)
        print(f"Added artist: {item['name']}")

        
    except Exception as e:
        print(f"ERROR: {str(e)}")
        continue
    
    if len(filter_artists) >= 200:
        print("\nStopped at 200 artists to avoid rate limits")
        break

print("=" * 70)
print(f" Total artists scraped: {len(filter_artists)}")

# ========================================
# INSERT INTO DATABASE
# ========================================
if filter_artists:
    print("\n Preparing to insert into database...")
    print(f"   • Total artists: {len(filter_artists)}")
    
    try:
        with engine.connect() as conn:
            # Insert data
            conn.execute(insert(artist_table), filter_artists)
            conn.commit()
            
    except Exception as e:
        print(f"\nError inserting data into database: {str(e)}")
        import traceback
        traceback.print_exc()
else:
    print("\n No artists found to insert.")
    print("Check your Spotify API credentials in .env")