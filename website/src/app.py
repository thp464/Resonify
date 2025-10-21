import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from sqlalchemy import create_engine, text, func

# Load environment variables from .env file
load_dotenv()

# Read database credentials
DB_USER = os.getenv("DB_USER")
DB_PASS = os.getenv("DB_PASS")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME")

# Create SQLAlchemy connection URL
DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Create SQLAlchemy engine
engine = create_engine(DATABASE_URL)

@app.route("/")
def home():
    return jsonify({"message": "Flask + MySQL API is running!"})

@app.route("/model")
def test_connection():
    """Test endpoint to verify database connection"""
    try:
        with engine.connect() as conn:
            result = conn.execute(text("SELECT * FROM artist LIMIT 5"))
            data = [dict(row._mapping) for row in result]
            return jsonify(data)
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# ========================================
# ARTIST ENDPOINTS
# ========================================

@app.route("/api/artists")
def get_all_artists():
    """
    Returns all artists with PAGINATION
    Query params: ?page=1&per_page=9
    Used by: Artists.jsx grid page
    """
    try:
        # Get pagination parameters from URL
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        
        with engine.connect() as conn:
            # Get total count of artists
            count_result = conn.execute(text("SELECT COUNT(*) as count FROM artist"))
            total_items = count_result.scalar()
            
            # Calculate pagination
            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page
            
            # Get paginated artists
            # SELECT ALL COLUMNS including new image_url, spotify_url, spotify_id
            query = text("""
                SELECT 
                    artist_id,
                    spotify_id,
                    Name,
                    Popularity,
                    Language,
                    Genre,
                    Upcoming_Event,
                    image_url,
                    spotify_url
                FROM artist 
                ORDER BY Popularity DESC
                LIMIT :limit OFFSET :offset
            """)
            
            result = conn.execute(query, {"limit": per_page, "offset": offset})
            artists = [dict(row._mapping) for row in result]
            
            return jsonify({
                'artists': artists,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/artists/<int:artist_id>")
def get_artist(artist_id):
    """
    Returns single artist by ID with ALL fields
    Used by: ArtistPage.jsx when viewing /artists/5
    """
    try:
        with engine.connect() as conn:
            # Query for specific artist with ALL columns
            query = text("""
                SELECT 
                    artist_id,
                    spotify_id,
                    Name,
                    Popularity,
                    Language,
                    Genre,
                    Upcoming_Event,
                    image_url,
                    spotify_url
                FROM artist 
                WHERE artist_id = :id
            """)
            
            result = conn.execute(query, {"id": artist_id})
            artist = result.mappings().first()
            
            if artist:
                return jsonify(dict(artist))
            else:
                return jsonify({"error": "Artist not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ========================================
# CONCERT ENDPOINTS
# ========================================

@app.route("/api/concerts")
def get_all_concerts():
    """
    Returns all concerts with PAGINATION
    Query params: ?page=1&per_page=9
    TODO: Implement after Ticketmaster scraping
    """
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        
        with engine.connect() as conn:
            # Get total count
            count_result = conn.execute(text("SELECT COUNT(*) as count FROM events"))
            total_items = count_result.scalar()
            
            # Calculate pagination
            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page
            
            # Get paginated concerts
            query = text("""
                SELECT 
                    event_id,
                    name,
                    date,
                    venue_name,
                    city,
                    state,
                    country,
                    genre,
                    url,
                    min_price,
                    max_price,
                    image_url
                FROM events 
                ORDER BY date ASC
                LIMIT :limit OFFSET :offset
            """)
            
            result = conn.execute(query, {"limit": per_page, "offset": offset})
            concerts = [dict(row._mapping) for row in result]
            
            return jsonify({
                'concerts': concerts,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        # If events table doesn't exist yet, return empty
        return jsonify({
            'concerts': [],
            'total_pages': 0,
            'current_page': 1,
            'total_items': 0
        })


@app.route("/api/concerts/<event_id>")
def get_concert(event_id):
    """
    Returns single concert by ID
    Used by: ConcertPage.jsx when viewing /concerts/abc123
    """
    try:
        with engine.connect() as conn:
            query = text("""
                SELECT 
                    event_id,
                    name,
                    date,
                    venue_name,
                    city,
                    state,
                    country,
                    genre,
                    url,
                    min_price,
                    max_price,
                    image_url
                FROM events 
                WHERE event_id = :id
            """)
            
            result = conn.execute(query, {"id": event_id})
            concert = result.mappings().first()
            
            if concert:
                # Format response to match Ticketmaster structure
                concert_dict = dict(concert)
                
                # Convert to Ticketmaster-like format for frontend
                formatted = {
                    'id': concert_dict['event_id'],
                    'name': concert_dict['name'],
                    'dates': {
                        'start': {
                            'localDate': concert_dict['date'].date().isoformat() if concert_dict['date'] else None,
                            'localTime': concert_dict['date'].time().isoformat() if concert_dict['date'] else None
                        }
                    },
                    '_embedded': {
                        'venues': [{
                            'name': concert_dict['venue_name'],
                            'city': {'name': concert_dict['city']},
                            'state': {'stateCode': concert_dict['state']},
                            'country': {'countryCode': concert_dict['country']}
                        }]
                    },
                    'priceRanges': [{
                        'min': concert_dict['min_price'],
                        'max': concert_dict['max_price'],
                        'currency': 'USD'
                    }] if concert_dict['min_price'] else None,
                    'images': [{'url': concert_dict['image_url']}] if concert_dict['image_url'] else [],
                    'classifications': [{
                        'genre': {'name': concert_dict['genre']}
                    }] if concert_dict['genre'] else [],
                    'url': concert_dict['url']
                }
                
                return jsonify(formatted)
            else:
                return jsonify({"error": "Concert not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 404


# ========================================
# GENRE ENDPOINTS (Placeholder)
# ========================================

@app.route("/api/genres")
def get_all_genres():
    """
    TODO: Implement after structuring genre data
    For now, returns unique genres from artists
    """
    try:
        with engine.connect() as conn:
            result = conn.execute(text("""
                SELECT DISTINCT Genre 
                FROM artist 
                WHERE Genre IS NOT NULL
                ORDER BY Genre
            """))
            genres = [{"name": row[0]} for row in result]
            return jsonify(genres)
    except Exception as e:
        return jsonify([])


@app.route("/api/genres/<genre_name>")
def get_genre(genre_name):
    """
    Returns artists in a specific genre
    Used by: GenrePage.jsx
    """
    try:
        with engine.connect() as conn:
            query = text("""
                SELECT 
                    artist_id,
                    spotify_id,
                    Name,
                    Popularity,
                    Language,
                    Genre,
                    Upcoming_Event,
                    image_url,
                    spotify_url
                FROM artist 
                WHERE Genre = :genre_name
                ORDER BY Popularity DESC
            """)
            
            result = conn.execute(query, {"genre_name": genre_name})
            artists = [dict(row._mapping) for row in result]
            
            return jsonify({
                "genre": genre_name,
                "artists": artists
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 404


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)