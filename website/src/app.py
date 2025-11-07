import os
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()

DB_USER = os.getenv("DB_USER")
DB_PASS = os.getenv("DB_PASS")
DB_HOST = os.getenv("DB_HOST", "127.0.0.1")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

app = Flask(__name__)
CORS(app, origins=["https://www.resonify.me", "http://localhost:5173"])
application = app

engine = create_engine(DATABASE_URL)

@app.route("/")
def home():
    return jsonify({"message": "Resonify API is running!"})

@app.route("/api", strict_slashes=False)
def homeAPI():
    return jsonify({"message": "Resonify API is running!"})

@app.route("/api/search", strict_slashes=False)
def global_search():
    try:
        q = request.args.get("q", "", type=str)
        like = f"%{q}%" if q else "%%"
        with engine.connect() as conn:
            artists = conn.execute(text("""
                SELECT artist_id, Name, Genre, Popularity, Followers, image_url
                FROM artist
                WHERE Name LIKE :like OR Genre LIKE :like
                ORDER BY Popularity DESC
                LIMIT 20
            """), {"like": like}).mappings().all()

            concerts = conn.execute(text("""
                SELECT e.event_id, e.Event_name, e.Date, e.City, e.State, e.Country, e.image_url,
                       a.artist_id, a.Name AS artist_name
                FROM event e
                LEFT JOIN artist a ON e.artist_id = a.artist_id
                WHERE e.Event_name LIKE :like OR a.Name LIKE :like OR e.City LIKE :like
                ORDER BY e.Date ASC
                LIMIT 20
            """), {"like": like}).mappings().all()

            genres = conn.execute(text("""
                SELECT genre_id, Name, Mood, Instrumentation, Origin
                FROM genre
                WHERE Name LIKE :like OR Mood LIKE :like OR Instrumentation LIKE :like
                ORDER BY Name ASC
                LIMIT 20
            """), {"like": like}).mappings().all()

        return jsonify({
            "query": q,
            "artists": [dict(r) for r in artists],
            "concerts": [dict(r) for r in concerts],
            "genres": [dict(r) for r in genres]
        })
    except Exception as e:
        return jsonify({"error": str(e), "query": q, "artists": [], "concerts": [], "genres": []}), 500

@app.route("/api/artists", strict_slashes=False)
def get_all_artists():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        sort_option = request.args.get('sort', type=str)
        search_query = request.args.get('search', type=str)
        genre_filter = request.args.get('genre', type=str)
        follow_min = request.args.get('follow_min', type=int)
        follow_max = request.args.get('follow_max', type=int)

        if genre_filter == "":
            genre_filter = None

        valid_sort_columns = {
            "Popularity": "Popularity",
            "Name": "Name",
            "Followers": "Followers",
            "Upcoming_Event": "Upcoming_Event"
        }
        sort_column = valid_sort_columns.get(sort_option)

        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:
            count_query = text("""
                SELECT COUNT(*) 
                FROM artist
                WHERE Name LIKE :search
                AND (:genre IS NULL OR Genre = :genre)
                AND (:follow_min IS NULL OR Followers >= :follow_min)
                AND (:follow_max IS NULL OR Followers <= :follow_max)
            """)

            count_result = conn.execute(count_query, {
                "search": search,
                "genre": genre_filter,
                "follow_min": follow_min,
                "follow_max": follow_max
            })
            total_items = count_result.scalar()

            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page

            if not sort_column:
                query = text("""
                    SELECT *
                    FROM artist
                    WHERE Name LIKE :search
                    AND (:genre IS NULL OR Genre = :genre)
                    AND (:follow_min IS NULL OR Followers >= :follow_min)
                    AND (:follow_max IS NULL OR Followers <= :follow_max)
                    LIMIT :limit OFFSET :offset
                """)
            else:
                query = text(f"""
                    SELECT *
                    FROM artist
                    WHERE Name LIKE :search
                    AND (:genre IS NULL OR Genre = :genre)
                    AND (:follow_min IS NULL OR Followers >= :follow_min)
                    AND (:follow_max IS NULL OR Followers <= :follow_max)
                    ORDER BY {sort_column} DESC
                    LIMIT :limit OFFSET :offset
                """)

            result = conn.execute(query, {
                "limit": per_page,
                "offset": offset,
                "search": search,
                "genre": genre_filter,
                "follow_min": follow_min,
                "follow_max": follow_max
            })

            artists = [dict(row._mapping) for row in result]

            return jsonify({
                'artists': artists,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/artists/<int:artist_id>", strict_slashes=False)
def get_artist(artist_id):
    try:
        with engine.connect() as conn:
            query = text("""
                SELECT 
                    *, artist.image_url as artist_image, event.image_url as event_image
                FROM artist 
                LEFT JOIN event ON artist.event_id = event.event_id
                WHERE artist.artist_id = :id
            """)
            result = conn.execute(query, {"id": artist_id})
            artist = result.mappings().first()
            if artist:
                return jsonify(dict(artist))
            else:
                return jsonify({"error": "Artist not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/concerts", strict_slashes=False)
def get_all_concerts():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        sort_option = request.args.get('sort', type=str)
        search_query = request.args.get('search', type=str)

        valid_sort_columns = {
            "Event_name": "Event_name",
            "Date": "Date",
            "Venue_name": "Venue_name"
        }
        sort_column = valid_sort_columns.get(sort_option)

        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:
            count_result = conn.execute(text("SELECT COUNT(*) as count FROM event"))
            total_items = count_result.scalar()

            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page

            if not sort_column:
                query = text("""
                    SELECT 
                        *, artist.Name as artist_name, artist.image_url as artist_image, event.image_url as event_image
                    FROM event
                    LEFT JOIN artist ON event.artist_id = artist.artist_id
                    WHERE Event_name LIKE :search
                    LIMIT :limit OFFSET :offset
                """)
            else:
                query = text(f"""
                    SELECT 
                        *, artist.Name as artist_name, artist.image_url as artist_image, event.image_url as event_image
                    FROM event
                    LEFT JOIN artist ON event.artist_id = artist.artist_id
                    WHERE Event_name LIKE :search
                    ORDER BY {sort_column} DESC
                    LIMIT :limit OFFSET :offset
                """)

            result = conn.execute(query, {
                "limit": per_page,
                "offset": offset,
                "search": search
            })

            concerts = [dict(row._mapping) for row in result]

            return jsonify({
                'concerts': concerts,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        return jsonify({
            'concerts': [],
            'total_pages': 0,
            'current_page': 1,
            'total_items': 0
        })


@app.route("/api/concerts/<event_id>", strict_slashes=False)
def get_concert(event_id):
    try:
        with engine.connect() as conn:
            query = text("""
                SELECT 
                    e.event_id,
                    e.Event_name,
                    e.Date,
                    e.Venue_name,
                    e.City,
                    e.State,
                    e.Country,
                    e.url,
                    e.Min_price,
                    e.Max_price,
                    e.image_url AS event_image,
                    a.artist_id,
                    a.Name AS artist_name,
                    a.image_url AS artist_image,
                    a.spotify_url,
                    a.Popularity,
                    a.Language,
                    g.genre_id,
                    g.Name AS genre_name,
                    g.Mood,
                    g.Instrumentation,
                    g.Origin
                FROM event e
                LEFT JOIN artist a ON e.artist_id = a.artist_id
                LEFT JOIN genre g ON a.genre_id = g.genre_id
                WHERE e.event_id = :id
            """)
            result = conn.execute(query, {"id": event_id})
            concert = result.mappings().first()

            if concert:
                return jsonify(dict(concert))
            else:
                return jsonify({"error": "Concert not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/genres", strict_slashes=False)
def get_all_genres():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        sort_option = request.args.get('sort', type=str)
        search_query = request.args.get('search', type=str)

        valid_sort_columns = {
            "Name": "Name",
            "Instrumentation": "Instrumentation",
            "Origin": "Origin",
            "Mood": "Mood"
        }
        sort_column = valid_sort_columns.get(sort_option)

        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:
            count_result = conn.execute(text("SELECT COUNT(*) as count FROM genre"))
            total_items = count_result.scalar()

            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page

            if not sort_column:
                query = text("""
                    SELECT *
                    FROM genre
                    WHERE Name LIKE :search
                    LIMIT :limit OFFSET :offset
                """)
            else:
                query = text(f"""
                    SELECT *
                    FROM genre
                    WHERE Name LIKE :search
                    ORDER BY {sort_column} DESC
                    LIMIT :limit OFFSET :offset
                """)

            result = conn.execute(query, {
                "limit": per_page,
                "offset": offset,
                "search": search
            })

            genres = [dict(row._mapping) for row in result]

            return jsonify({
                'genres': genres,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })
    except Exception as e:
        return jsonify({
            'genres': [],
            'total_pages': 0,
            'current_page': 1,
            'total_items': 0
        })


@app.route("/api/genres/<int:genre_id>", strict_slashes=False)
def get_genre_by_id(genre_id):
    try:
        with engine.connect() as conn:
            genre_query = text("""
                SELECT 
                    genre_id,
                    Name AS genre_name,
                    Mood,
                    Instrumentation,
                    Subtag,
                    Origin
                FROM genre
                WHERE genre_id = :id
            """)
            result = conn.execute(genre_query, {"id": genre_id})
            genre = result.mappings().first()

            if not genre:
                return jsonify({"error": "Genre not found"}), 404

            genre_dict = dict(genre)

            artist_query = text("""
                SELECT 
                    artist_id,
                    Name AS artist_name,
                    image_url AS artist_image,
                    Popularity
                FROM artist
                WHERE genre_id = :id
                ORDER BY Popularity DESC
            """)
            artist_result = conn.execute(artist_query, {"id": genre_id})
            artists = [dict(row._mapping) for row in artist_result]

            concert_query = text("""
                SELECT 
                    e.event_id,
                    e.Event_name,
                    e.Date,
                    e.City,
                    e.image_url AS event_image
                FROM event e
                JOIN artist a ON e.artist_id = a.artist_id
                WHERE a.genre_id = :id
                ORDER BY e.Date ASC
            """)
            concert_result = conn.execute(concert_query, {"id": genre_id})
            concerts = [dict(row._mapping) for row in concert_result]

            return jsonify({
                **genre_dict,
                "artists": artists,
                "artist_count": len(artists),
                "concerts": concerts,
                "concert_count": len(concerts)
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/genres/name/<genre_name>", strict_slashes=False)
def get_genre_by_name(genre_name):
    try:
        with engine.connect() as conn:
            genre_query = text("""
                SELECT 
                    genre_id,
                    name,
                    reach,
                    total,
                    wiki_summary,
                    wiki_content
                FROM genre 
                WHERE name = :genre_name
            """)
            result = conn.execute(genre_query, {"genre_name": genre_name})
            genre = result.mappings().first()

            if not genre:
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

            return jsonify({
                **genre_dict,
                'related_artists': artists,
                'artist_count': len(artists)
            })
    except Exception as e:
        return jsonify({"error": str(e)}), 404


@app.route("/api/debug/genre/<int:genre_id>")
def debug_genre(genre_id):
    try:
        with engine.connect() as conn:
            result = conn.execute(text("SELECT * FROM genre WHERE genre_id = :id"), {"id": genre_id})
            row = result.mappings().first()
            if row:
                return jsonify(dict(row))
            else:
                return jsonify({"error": f"No genre found for ID {genre_id}"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500



if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
