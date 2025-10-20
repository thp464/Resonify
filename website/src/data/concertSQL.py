from api.ticketmasterAPI import search_events, get_event_details
from sqlalchemy import create_engine, text, Table, Column, Integer, String, Boolean, MetaData, insert, DateTime, Float
from dotenv import load_dotenv
import os

load_dotenv()

db_user = os.environ["DB_USER"]
db_pass = os.environ["DB_PASS"]
db_host = os.environ.get("DB_HOST", "127.0.0.1")
db_port = os.environ.get("DB_PORT", 3306)
db_name = os.environ["DB_NAME"]

metadata = MetaData()

# SQLAlchemy connection URL
DATABASE_URL = f"mysql+pymysql://{db_user}:{db_pass}@{db_host}:{db_port}/{db_name}"
engine = create_engine(DATABASE_URL, echo=True, future=True)

events_table = Table(
    'events',
    metadata,
    Column('event_id', String(100), primary_key=True),
    Column('name', String(255), nullable=False),
    Column('date', DateTime),
    Column('venue_name', String(255)),
    Column('city', String(100)),
    Column('state', String(50)),
    Column('country', String(50)),
    Column('genre', String(100)),
    Column('url', String(500)),
    Column('min_price', Float),
    Column('max_price', Float),
    Column('image_url', String(500))
)

venues_table = Table(
    'venues',
    metadata,
    Column('venue_id', String(100), primary_key=True),
    Column('name', String(255), nullable=False),
    Column('city', String(100)),
    Column('state', String(50)),
    Column('country', String(50)),
    Column('address', String(255)),
    Column('postal_code', String(20)),
    Column('latitude', Float),
    Column('longitude', Float),
    Column('url', String(500))
)