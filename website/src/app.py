import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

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
    return jsonify({"message": "Resonify API is running!"})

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
    Used by: Concerts.jsx grid page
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
                return jsonify(dict(concert))
            else:
                return jsonify({"error": "Concert not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 404


# ========================================
# GENRE ENDPOINTS (UPDATED FOR PHASE 2)
# ========================================

@app.route("/api/genres")
def get_all_genres():
    """
    Returns all genres with PAGINATION from Last.fm genres table
    Query params: ?page=1&per_page=9
    Used by: Genres.jsx grid page
    """
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        
        with engine.connect() as conn:
            # Get total count of genres
            count_result = conn.execute(text("SELECT COUNT(*) as count FROM genres"))
            total_items = count_result.scalar()
            
            # Calculate pagination
            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page
            
            # Get paginated genres
            query = text("""
                SELECT 
                    genre_id,
                    name,
                    reach,
                    total,
                    wiki_summary,
                    wiki_content
                FROM genres 
                ORDER BY reach DESC
                LIMIT :limit OFFSET :offset
            """)
            
            result = conn.execute(query, {"limit": per_page, "offset": offset})
            genres = [dict(row._mapping) for row in result]
            
            return jsonify({
                'genres': genres,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        # If genres table doesn't exist yet, return empty
        print(f"Error fetching genres: {e}")
        return jsonify({
            'genres': [],
            'total_pages': 0,
            'current_page': 1,
            'total_items': 0
        })


@app.route("/api/genres/<int:genre_id>")
def get_genre_by_id(genre_id):
    """
    Returns single genre by ID from Last.fm genres table
    Used by: GenrePage.jsx when viewing /genres/5
    """
    try:
        with engine.connect() as conn:
            # Get genre details
            genre_query = text("""
                SELECT 
                    genre_id,
                    name,
                    reach,
                    total,
                    wiki_summary,
                    wiki_content
                FROM genres 
                WHERE genre_id = :id
            """)
            
            result = conn.execute(genre_query, {"id": genre_id})
            genre = result.mappings().first()
            
            if not genre:
                return jsonify({"error": "Genre not found"}), 404
            
            genre_dict = dict(genre)
            
            # Get artists in this genre (matching by name)
            artists_query = text("""
                SELECT 
                    artist_id,
                    spotify_id,
                    Name,
                    Popularity,
                    Language,
                    Genre,
                    image_url,
                    spotify_url
                FROM artist 
                WHERE Genre LIKE :genre_name
                ORDER BY Popularity DESC
                LIMIT 20
            """)
            
            artist_result = conn.execute(artists_query, {"genre_name": f"%{genre_dict['name']}%"})
            artists = [dict(row._mapping) for row in artist_result]
            
            # Combine genre info with related artists
            response = {
                **genre_dict,
                'related_artists': artists,
                'artist_count': len(artists)
            }
            
            return jsonify(response)
            
    except Exception as e:
        return jsonify({"error": str(e)}), 404


@app.route("/api/genres/name/<genre_name>")
def get_genre_by_name(genre_name):
    """
    Returns genre by name with related artists
    Alternative endpoint for accessing genres by name
    Used by: Links from artist pages that use genre names
    """
    try:
        with engine.connect() as conn:
            # Get genre details by name
            genre_query = text("""
                SELECT 
                    genre_id,
                    name,
                    reach,
                    total,
                    wiki_summary,
                    wiki_content
                FROM genres 
                WHERE name = :genre_name
            """)
            
            result = conn.execute(genre_query, {"genre_name": genre_name})
            genre = result.mappings().first()
            
            if not genre:
                # If genre not in Last.fm table, return basic info
                return jsonify({
                    "name": genre_name,
                    "reach": 0,
                    "total": 0,
                    "wiki_summary": None,
                    "wiki_content": None,
                    "related_artists": [],
                    "artist_count": 0
                })
            
            genre_dict = dict(genre)
            
            # Get artists in this genre
            artists_query = text("""
                SELECT 
                    artist_id,
                    spotify_id,
                    Name,
                    Popularity,
                    Language,
                    Genre,
                    image_url,
                    spotify_url
                FROM artist 
                WHERE Genre = :genre_name
                ORDER BY Popularity DESC
                LIMIT 20
            """)
            
            artist_result = conn.execute(artists_query, {"genre_name": genre_name})
            artists = [dict(row._mapping) for row in artist_result]
            
            response = {
                **genre_dict,
                'related_artists': artists,
                'artist_count': len(artists)
            }
            
            return jsonify(response)
            
    except Exception as e:
        return jsonify({"error": str(e)}), 404


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)