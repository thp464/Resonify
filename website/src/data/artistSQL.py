from api.spotifyAPI import get_random_artists, get_access_token
from sqlalchemy import create_engine, text, Table, Column, Integer, String, Boolean, MetaData, insert
from dotenv import load_dotenv
import os

load_dotenv()

db_user = os.environ["DB_USER"]
db_pass = os.environ["DB_PASS"]
db_host = os.environ.get("DB_HOST", "127.0.0.1")
db_port = os.environ.get("DB_PORT", 3306)
db_name = os.environ["DB_NAME"]

MAX_POPULARITY = 60
NUM_QUERYS = 15

metadata = MetaData()

# SQLAlchemy connection URL
DATABASE_URL = f"mysql+pymysql://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
engine = create_engine(DATABASE_URL, echo=True, future=True)

artist_token = get_access_token()

artist_table = Table(
    'artist',  
    metadata,         
    Column('artist_id', Integer, primary_key=True, autoincrement=True),
    Column('Name', String(255), nullable=False),
    Column('Popularity', Integer),
    Column('Language', String(100)),
    Column('Genre', String(100)),
    Column('Upcoming Event', Boolean)
)

filter_artists = []
for i in range(26):
    ascii_char = chr(97 + i) 
    random_artists = get_random_artists(artist_token, 50, ascii_char)
    items = random_artists.get('artists', {}).get('items', [])
    for artist in items:
        if artist['popularity'] > 0 and artist['popularity'] <= MAX_POPULARITY and artist['name']:
            dict_artist = {
                'Name': artist['name'],
                'Popularity': artist['popularity'],
                'Language': 'English' if 'english' in artist['genres'] else 'Non-English', #TODO: improve this logic
                'Genre': artist['genres'][0] if artist['genres'] else None,
                'Upcoming_Event': False #TODO: set to True if artist has upcoming events. Need to use other API for this
            }
            filter_artists.append(dict_artist)


with engine.connect() as conn:
    conn.execute(insert(artist_table), filter_artists)
    conn.commit()

