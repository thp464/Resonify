import sys
import os
from dotenv import load_dotenv

current_dir = os.path.dirname(os.path.abspath(__file__))

possible_env_paths = [
    os.path.join(current_dir, "..", "..", "..", ".env"),
    os.path.join(current_dir, "..", "..", ".env"),
    os.path.join(current_dir, "..", ".env"),
    os.path.join(current_dir, ".env")
]

env_loaded = False
for env_path in possible_env_paths:
    if os.path.exists(env_path):
        load_dotenv(env_path)
        print(f"Loaded .env from: {env_path}")
        env_loaded = True
        break

if not env_loaded:
    print("ERROR: Could not find .env file")
    sys.exit(1)

parent_dir = os.path.abspath(os.path.join(current_dir, ".."))
sys.path.insert(0, parent_dir)

from api.lastfmAPI import get_top_tags, get_tag_info
from sqlalchemy import create_engine, Table, Column, Integer, String, Text, MetaData, insert

db_user = os.environ.get("DB_USER")
db_pass = os.environ.get("DB_PASS")
db_host = os.environ.get("DB_HOST", "127.0.0.1")
db_port = os.environ.get("DB_PORT", 3306)
db_name = os.environ.get("DB_NAME")
lastfm_key = os.environ.get("LASTFM_API_KEY")

if not all([db_user, db_pass, db_name, lastfm_key]):
    print("ERROR: Missing required environment variables")
    sys.exit(1)

metadata = MetaData()

DATABASE_URL = f"mysql+pymysql://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
engine = create_engine(DATABASE_URL, echo=False, future=True)

print("Getting Last.fm genre data...")

genres_table = Table(
    'genres',  
    metadata,         
    Column('genre_id', Integer, primary_key=True, autoincrement=True),
    Column('name', String(100), unique=True, nullable=False),
    Column('reach', Integer),
    Column('total', Integer),
    Column('wiki_summary', Text),
    Column('wiki_content', Text)
)

print("Creating database table...")
try:
    metadata.create_all(engine)
    print("Table created successfully")
except Exception as e:
    print(f"Database error: {e}")
    sys.exit(1)

genres_list = []
seen_genre_names = set()

print("Fetching top genres from Last.fm...")

try:
    top_tags_response = get_top_tags(limit=150)
    tags = top_tags_response.get('tags', {}).get('tag', [])
    
    print(f"Found {len(tags)} potential genres")
    
    for idx, tag_data in enumerate(tags, 1):
        genre_name = tag_data.get('name', '').strip()
        
        if not genre_name or genre_name.lower() in seen_genre_names:
            continue
        
        print(f"[{idx:>3}/{len(tags)}] Processing: {genre_name:<30}", end=' ', flush=True)
        
        try:
            genre_info_response = get_tag_info(genre_name)
            genre_details = genre_info_response.get('tag', {})
            
            wiki = genre_details.get('wiki', {})
            wiki_summary = wiki.get('summary', '').strip()
            wiki_content = wiki.get('content', '').strip()
            
            if wiki_summary or wiki_content:
                genre_dict = {
                    'name': genre_name,
                    'reach': int(genre_details.get('reach', 0)),
                    'total': int(genre_details.get('total', 0)),
                    'wiki_summary': wiki_summary[:5000] if wiki_summary else None,
                    'wiki_content': wiki_content[:10000] if wiki_content else None
                }
                
                genres_list.append(genre_dict)
                seen_genre_names.add(genre_name.lower())
                print("OK")
            else:
                print("(no description)")
                
            if len(genres_list) >= 150:
                print("\nStopped at 150 genres")
                break
                
        except Exception as e:
            print(f"Error: {str(e)}")
            continue
    
except Exception as e:
    print(f"Failed to fetch genres from Last.fm: {e}")
    sys.exit(1)

print(f"Total genres scraped: {len(genres_list)}")

if genres_list:
    print("\nInserting into database...")
    
    with_wiki = sum(1 for g in genres_list if g['wiki_summary'])
    with_reach = sum(1 for g in genres_list if g['reach'] > 0)
    
    print(f"Total genres: {len(genres_list)}")
    print(f"With descriptions: {with_wiki}")
    print(f"With reach data: {with_reach}")
    
    try:
        with engine.connect() as conn:
            for genre in genres_list:
                try:
                    conn.execute(insert(genres_table), genre)
                except Exception as e:
                    if 'Duplicate entry' in str(e):
                        print(f"Skipped duplicate: {genre['name']}")
                    else:
                        print(f"Error inserting {genre['name']}: {e}")
            
            conn.commit()
            print(f"\nSuccessfully inserted {len(genres_list)} genres")
            
    except Exception as e:
        print(f"\nError inserting data: {str(e)}")
        import traceback
        traceback.print_exc()
else:
    print("\nNo genres found to insert")

print("\nGenre scraping complete")
print(f"Database: {db_name}")
print(f"Table: genres")
print(f"Total records: {len(genres_list)}")