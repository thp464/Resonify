from dotenv import load_dotenv
import os
import sys


load_dotenv()
current_dir = os.path.dirname(os.path.abspath(__file__))

parent_dir = os.path.abspath(os.path.join(current_dir, ".."))   # website/src/
sys.path.insert(0, parent_dir)

from api.ticketmasterAPI import search_events, get_event_details
# ------------------ FIXED IMPORT ------------------
from api.eventbriteAPI import search_events_by_artist as eb_search_events, get_event_details as eb_get_event_details
# --------------------------------------------------
from sqlalchemy import create_engine, text, Table, Column, Integer, String, Boolean, MetaData, insert, DateTime, Float
from artistName import artist_names

db_user = os.environ["DB_USER"]
db_pass = os.environ["DB_PASS"]
db_host = os.environ.get("DB_HOST", "127.0.0.1")
db_port = os.environ.get("DB_PORT", 3306)
db_name = os.environ["DB_NAME"]

metadata = MetaData()

# SQLAlchemy connection URL
DATABASE_URL = f"mysql+pymysql://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
engine = create_engine(DATABASE_URL, echo=True, future=True)

event_table = Table(
    'event',
    metadata,
    Column('event_id', String(100), primary_key=True),
    Column('Name', String(255), nullable=False),
    Column('Date', DateTime),
    Column('Venue_name', String(255)),
    Column('City', String(100)),
    Column('State', String(50)),
    Column('Country', String(50)),
    Column('Genre', String(100)),
    Column('url', String(500)),
    Column('Min_price', Float),
    Column('Max_price', Float),
    Column('image_url', String(500))
)

venues_table = Table(
    'venues',
    metadata,
    Column('venue_id', String(100), primary_key=True),
    Column('Name', String(255), nullable=False),
    Column('City', String(100)),
    Column('State', String(50)),
    Column('Country', String(50)),
    Column('Address', String(255)),
    Column('Postal_code', String(20)),
    Column('Latitude', Float),
    Column('Longitude', Float),
    Column('url', String(500))
)

artist_with_events = set() 
filter_events = []

for artist in artist_names:
    event = search_events(keyword=artist, classification_name="music", size=1)
    if "_embedded" in event and not event['_embedded']['events'][0]['id'] in artist_with_events:
        price = eb_search_events(q=artist)
        print(price)
        print(f"Found events for artist: {artist}")
        dict_event = {
            'event_id': event['_embedded']['events'][0]['id'],
            'Name': event['_embedded']['events'][0]['name'],
            'Date': event['_embedded']['events'][0]['dates']['start'].get('localDate'),
            'Venue_name': event.get('_embedded', {}).get('events', [{}])[0].get('_embedded', {}).get('venues', [{}])[0].get('name'),
            'City': event['_embedded']['events'][0]['_embedded']['venues'][0]['city']['name'],
            'State': event['_embedded']['events'][0]['_embedded']['venues'][0].get('state', {}).get('name'),
            'Country': event['_embedded']['events'][0]['_embedded']['venues'][0]['country']['name'],
            'Genre': event['_embedded']['events'][0]['classifications'][0]['genre']['name'],
            'url': event['_embedded']['events'][0]['url'],
            'Min_price': event['_embedded']['events'][0].get('priceRanges', [{}])[0].get('min'),
            'Max_price': event['_embedded']['events'][0].get('priceRanges', [{}])[0].get('max'),
            'image_url': event['_embedded']['events'][0]['images'][0]['url']
        }
        filter_events.append(dict_event)
        artist_with_events.add(event['_embedded']['events'][0]['id'])


    
# if filter_events:
#     print("\n Preparing to insert into database...")
#     print(f"   • Total artists: {len(filter_events)}")

#     try:
#         with engine.connect() as conn:
#             # Insert data
#             conn.execute(insert(event_table), filter_events)
#             conn.commit()
            
#     except Exception as e:
#         print(f"\nError inserting data into database: {str(e)}")
#         import traceback
#         traceback.print_exc()
# else:
#     print("\n No artists found to insert.")
#     print("Check your Spotify API credentials in .env")