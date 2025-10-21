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

from api.spotifyAPI import get_random_artists, get_access_token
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

print("🔑 Getting Spotify access token...")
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
    Column('spotify_url', String(500))
)

print("\n📊 Creating/verifying database table...")
try:
    metadata.create_all(engine)
    print(" Table 'artist' is ready!")
except Exception as e:
    print(f" Database error: {e}")
    sys.exit(1)

# ========================================
# SCRAPE ARTISTS FROM SPOTIFY
# ========================================
filter_artists = []
seen_spotify_ids = set()

print("\n🎵 Starting Spotify artist scraping...")
print("=" * 70)

for i in range(26):
    ascii_char = chr(97 + i) 
    print(f"[{i+1:>2}/26] Searching '{ascii_char}'... ", end='', flush=True)
    
    try:
        random_artists = get_random_artists(artist_token, 50, ascii_char)
        items = random_artists.get('artists', {}).get('items', [])
        
        count_before = len(filter_artists)
        
        for artist in items:
            if artist['id'] in seen_spotify_ids:
                continue
                
            if artist['popularity'] > 0 and artist['popularity'] <= MAX_POPULARITY and artist['name']:
                
                # Get image URL
                image_url = None
                if artist.get('images') and len(artist['images']) > 0:
                    image_url = artist['images'][0]['url']
                
                # Get Spotify URL
                spotify_url = None
                if artist.get('external_urls') and 'spotify' in artist['external_urls']:
                    spotify_url = artist['external_urls']['spotify']
                
                dict_artist = {
                    'spotify_id': artist['id'],
                    'Name': artist['name'],
                    'Popularity': artist['popularity'],
                    'Language': 'English' if any('english' in genre.lower() for genre in artist.get('genres', [])) else 'Non-English',
                    'Genre': artist['genres'][0] if artist.get('genres') else None,
                    'Upcoming_Event': False,
                    'image_url': image_url,
                    'spotify_url': spotify_url
                }
                
                filter_artists.append(dict_artist)
                seen_spotify_ids.add(artist['id'])
                
                if len(filter_artists) >= 200:
                    print(f"found {len(filter_artists) - count_before} ⚠️ LIMIT REACHED")
                    break
        
        new_count = len(filter_artists) - count_before
        print(f"found {new_count}")
        
    except Exception as e:
        print(f"ERROR: {str(e)}")
        continue
    
    if len(filter_artists) >= 200:
        print("\nStopped at 200 artists to avoid rate limits")
        break

print("=" * 70)
print(f"✅ Total artists scraped: {len(filter_artists)}")

# ========================================
# INSERT INTO DATABASE
# ========================================
if filter_artists:
    print("\n📦 Preparing to insert into database...")
    
    # Statistics
    with_images = sum(1 for a in filter_artists if a['image_url'])
    with_spotify_url = sum(1 for a in filter_artists if a['spotify_url'])
    
    print(f"   • Total artists: {len(filter_artists)}")
    print(f"   • With images: {with_images} ({with_images/len(filter_artists)*100:.1f}%)")
    print(f"   • With Spotify URLs: {with_spotify_url} ({with_spotify_url/len(filter_artists)*100:.1f}%)")
    
    try:
        with engine.connect() as conn:
            # Insert data
            conn.execute(insert(artist_table), filter_artists)
            conn.commit()
            
            print(f"\n✅ Successfully inserted {len(filter_artists)} artists into database!")
            
            # Show sample of what was inserted
            result = conn.execute(text("""
                SELECT Name, Popularity, Genre, 
                       CASE WHEN image_url IS NOT NULL THEN '✓' ELSE '✗' END as has_img,
                       CASE WHEN spotify_url IS NOT NULL THEN '✓' ELSE '✗' END as has_url
                FROM artist 
                ORDER BY Popularity DESC
                LIMIT 5
            """))
            
            print("\nTop 5 most popular artists inserted:")
            print("-" * 85)
            print(f"{'Artist Name':<40} | Pop | {'Genre':<18} | Img | URL")
            print("-" * 85)
            for row in result:
                print(f"{row[0]:<40} | {row[1]:>3} | {row[2] or 'N/A':<18} | {row[3]:>3} | {row[4]:>3}")
            print("-" * 85)
            
            print("\n🎉 SUCCESS! Database is ready!")
            print("\nNext steps:")
            print("  1. Start backend:  python app.py")
            print("  2. Start frontend: cd website && npm run dev")
            print("  3. Visit: http://localhost:5173/artists")
            
    except Exception as e:
        print(f"\nError inserting data into database: {str(e)}")
        import traceback
        traceback.print_exc()
else:
    print("\n No artists found to insert.")
    print("Check your Spotify API credentials in .env")