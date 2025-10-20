import os
from flask import Flask, jsonify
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
    return jsonify({"message": "Flask + MySQL API is running!"})

@app.route("/model")
def test_connection():
    try:
        with engine.connect() as conn:
            result = conn.execute(text("SELECT * FROM artist"))
            data = [dict(row) for row in result.mappings()]
            return jsonify(data)
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500


# NEW Artist Endpoints
# ENDPOINT 1: Get ALL artists (for Artists grid page)
@app.route("/api/artists")
def get_all_artists():
    """
    Returns all artists from database
    Used by: Artists.jsx grid page
    """
    try:
        with engine.connect() as conn:
            # Query all artists, limit to 50 for now
            result = conn.execute(text("SELECT * FROM artist LIMIT 50"))
            # Convert rows to list of dictionaries
            artists = [dict(row._mapping) for row in result]
            return jsonify(artists)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ENDPOINT 2: fetch a specific artist by ID (for instance pages)
@app.route("/api/artists/<int:artist_id>")
def get_artist(artist_id):
    """
    Returns single artist by ID
    Used by: ArtistPage.jsx when viewing /artists/5
    """
    try:
        with engine.connect() as conn:
            # Query for specific artist
            result = conn.execute(
                text("SELECT * FROM artist WHERE artist_id = :id"),
                {"id": artist_id}
            )
            artist = result.mappings().first()
            if artist:
                return jsonify(dict(artist))
            else:
                return jsonify({"error": "Artist not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500



# PLACEHOLDER ENDPOINTS - Concert/Genre
# ENDPOINT 3: Get ALL concerts (placeholder)
@app.route("/api/concerts")
def get_all_concerts():
    """
    TODO: Implement after Ticketmaster scraping
    For now, returns empty array
    """
    return jsonify([])

# ENDPOINT 4: Get ONE concert by ID (placeholder)
@app.route("/api/concerts/<int:concert_id>")
def get_concert(concert_id):
    """
    TODO: Implement after Ticketmaster scraping
    For now, returns 404
    """
    return jsonify({"error": "Concert data not yet available"}), 404

# ENDPOINT 5: Get ALL genres (placeholder)
@app.route("/api/genres")
def get_all_genres():
    """
    TODO: Implement after structuring genre data
    For now, returns empty array
    """
    return jsonify([])

# ENDPOINT 6: Get ONE genre by ID (placeholder)
@app.route("/api/genres/<int:genre_id>")
def get_genre(genre_id):
    """
    TODO: Implement after structuring genre data
    For now, returns 404
    """
    return jsonify({"error": "Genre data not yet available"}), 404









if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
