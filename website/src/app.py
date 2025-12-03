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
CORS(app, origins=[
    "https://resonify.me",
    "https://www.resonify.me",
    "http://localhost:5173"
])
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
        q = request.args.get("q", "", type=str).strip()
        if not q:
            return jsonify({"query": q, "artists": [], "concerts": [], "genres": []})
        words = q.split()
        params = {f"w{i}": f"%{w}%" for i, w in enumerate(words)}

        def build_conditions(columns):
            groups = []
            for wi in range(len(words)):
                or_block = " OR ".join([f"{col} LIKE :w{wi}" for col in columns])
                groups.append(f"({or_block})")
            return " AND ".join(groups)

        artist_where = build_conditions(["Name", "Genre"])
        concert_where = build_conditions(["e.Event_name", "a.Name", "e.City"])
        genre_where = build_conditions(["Name", "Mood", "Instrumentation", "Origin"])

        with engine.connect() as conn:
            artists = conn.execute(
                text(f"""
                    SELECT artist_id, Name, Genre, Popularity, Followers, image_url
                    FROM artist
                    WHERE {artist_where}
                    ORDER BY Popularity DESC
                    LIMIT 20
                """),
                params
            ).mappings().all()

            concerts = conn.execute(
                text(f"""
                    SELECT e.event_id, e.Event_name, e.Date, e.City, e.State, e.Country, e.image_url,
                           a.artist_id, a.Name AS artist_name
                    FROM event e
                    LEFT JOIN artist a ON e.artist_id = a.artist_id
                    WHERE {concert_where}
                    ORDER BY e.Date ASC
                    LIMIT 20
                """),
                params
            ).mappings().all()

            genres = conn.execute(
                text(f"""
                    SELECT genre_id, Name, Mood, Instrumentation, Origin
                    FROM genre
                    WHERE {genre_where}
                    ORDER BY Name ASC
                    LIMIT 20
                """),
                params
            ).mappings().all()

        return jsonify({
            "query": q,
            "artists": [dict(r) for r in artists],
            "concerts": [dict(r) for r in concerts],
            "genres": [dict(r) for r in genres]
        })

    except Exception as e:
        return jsonify({
            "error": str(e),
            "query": q,
            "artists": [], 
            "concerts": [], 
            "genres": []
        }), 500
    
@app.route("/api/genres/subtags")
def get_subtags():
    try:
        with engine.connect() as conn:
            rows = conn.execute(text("""
                SELECT DISTINCT TRIM(LOWER(Subtag)) AS cleaned
                FROM genre
                WHERE Subtag IS NOT NULL AND TRIM(Subtag) <> ''
                ORDER BY cleaned ASC
            """)).mappings().all()

        # Capitalize for clean UI
        subtags = [row["cleaned"].capitalize() for row in rows]

        return jsonify(subtags)

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/distinct/countries")
def get_distinct_countries():
    try:
        with engine.connect() as conn:
            rows = conn.execute(text("SELECT DISTINCT Country FROM event WHERE Country IS NOT NULL")).mappings().all()
            countries = [row["Country"] for row in rows]
        return jsonify({"countries": countries})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/distinct/genres")
def get_distinct_genres():
    try:
        with engine.connect() as conn:
            rows = conn.execute(text("SELECT DISTINCT Genre FROM artist WHERE Genre IS NOT NULL")).mappings().all()
            genres = [row["Genre"] for row in rows]
        return jsonify({"genres": genres})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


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
        status = request.args.get("status")
        if status:
         query = query.filter(Concert.Status == status)


        if genre_filter == "":
            genre_filter = None

        valid_sort_columns = {
            "Popularity": "Popularity",
            "Name": "Name",
            "Followers": "Followers",
            "Upcoming_Event": "Upcoming_Event",
            "genre_id": "genre_id"
        }
        sort_column = valid_sort_columns.get(sort_option)
        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:
            count_query = text("""
                SELECT COUNT(*) 
                FROM artist
                WHERE (Name LIKE :search OR Genre LIKE :search)
                AND (:genre IS NULL OR Genre = :genre)
                AND (:follow_min IS NULL OR Followers >= :follow_min)
                AND (:follow_max IS NULL OR Followers <= :follow_max)
            """)

            total_items = conn.execute(count_query, {
                "search": search,
                "genre": genre_filter,
                "follow_min": follow_min,
                "follow_max": follow_max
            }).scalar()

            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page

            if not sort_column:
                query = text("""
                    SELECT *
                    FROM artist
                    WHERE (Name LIKE :search OR Genre LIKE :search)
                    AND (:genre IS NULL OR Genre = :genre)
                    AND (:follow_min IS NULL OR Followers >= :follow_min)
                    AND (:follow_max IS NULL OR Followers <= :follow_max)
                    LIMIT :limit OFFSET :offset
                """)
            else:
                query = text(f"""
                    SELECT *
                    FROM artist
                    WHERE (Name LIKE :search OR Genre LIKE :search)
                    AND (:genre IS NULL OR Genre = :genre)
                    AND (:follow_min IS NULL OR Followers >= :follow_min)
                    AND (:follow_max IS NULL OR Followers <= :follow_max)
                    ORDER BY {sort_column} ASC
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
            result = conn.execute(query, {"id": artist_id}).mappings().first()
            if result:
                return jsonify(dict(result))
            else:
                return jsonify({"error": "Artist not found"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/concerts", strict_slashes=False)
def get_all_concerts_route():
    return get_all_concerts()

@app.route("/api/concerts/<event_id>", strict_slashes=False)
def get_concert_route(event_id):
    print(f"DEBUG: Received event_id: {event_id}")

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
                WHERE e.event_id = :event_id
            """)

            result = conn.execute(query, {"event_id": event_id}).mappings().first()

            if result:
                return jsonify(dict(result))
            else:
                print("DEBUG: Concert not found")
                return jsonify({"error": "Concert not found"}), 404

    except Exception as e:
        print("DEBUG ERROR:", str(e))
        return jsonify({"error": str(e)}), 500

def get_all_concerts():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        sort_option = request.args.get('sort', type=str)
        search_query = request.args.get('search', type=str)

        country_filter = request.args.get('country', type=str)
        if country_filter == "":
            country_filter = None

        status_filter = None

        genre_filter = request.args.get("genre")
        if genre_filter == "":
            genre_filter = None
 
        valid_sort_columns = {
            "Event_name": "Event_name",
            "Date": "Date",
            "Venue_name": "Venue_name",
            "City": "City",
            "Country": "Country"
        }
        sort_column = valid_sort_columns.get(sort_option)

        # Empty search => wildcard
        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:
            # ---------- shared params ----------
            params = {
                "search": search,
                "country": f"%{country_filter}%" if country_filter else None,
                "genre": genre_filter,
                "limit": per_page,
                "offset": (page - 1) * per_page,
            }

            # ---------- COUNT query ----------
            count_sql = """
                SELECT COUNT(*) 
                FROM event e
                LEFT JOIN artist a ON e.artist_id = a.artist_id
                LEFT JOIN genre g ON a.genre_id = g.genre_id
                WHERE 
                (
                    e.Event_name LIKE :search
                    OR e.Venue_name LIKE :search
                    OR e.City LIKE :search
                    OR e.State LIKE :search
                    OR e.Country LIKE :search
                    OR g.Name LIKE :search
                )
                AND (:country IS NULL OR e.Country LIKE :country)
                AND (:genre IS NULL OR g.Name = :genre)
            """

            # Only apply status filter if a value was actually provided
            if status_filter is not None:
                count_sql += " AND e.Status = :status"

            total_items = conn.execute(text(count_sql), params).scalar()

            total_pages = (total_items + per_page - 1) // per_page

            # ---------- MAIN SELECT query ----------
            base_sql = """
                SELECT 
                    e.event_id,
                    e.Event_name,
                    e.Date,
                    e.Venue_name,
                    e.City,
                    e.State,
                    e.Country,
                    e.image_url AS event_image,
                    a.artist_id,
                    a.Name AS artist_name,
                    a.image_url AS artist_image,
                    g.genre_id,
                    g.Name AS genre_name,
                    g.Name AS Genre
                FROM event e
                LEFT JOIN artist a ON e.artist_id = a.artist_id
                LEFT JOIN genre g ON a.genre_id = g.genre_id
                WHERE 
                (
                    e.Event_name LIKE :search
                    OR e.Venue_name LIKE :search
                    OR e.City LIKE :search
                    OR e.State LIKE :search
                    OR e.Country LIKE :search
                    OR g.Name LIKE :search
                )
                AND (:country IS NULL OR e.Country LIKE :country)
                AND (:genre IS NULL OR g.Name = :genre)
            """

            if status_filter is not None:
                base_sql += " AND e.Status = :status"

            # Sorting
            if sort_column:
                base_sql += f" ORDER BY {sort_column} ASC"
            else:
                base_sql += " ORDER BY e.Event_name ASC"

            base_sql += " LIMIT :limit OFFSET :offset"

            query = text(base_sql)

            concerts = [
                dict(row._mapping)
                for row in conn.execute(query, params)
            ]

            return jsonify({
                'concerts': concerts,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })

    except Exception as e:
        print("ERROR in get_all_concerts:", e)
        return jsonify({
            'error': str(e),
            'concerts': [], 
            'total_pages': 0, 
            'current_page': 1, 
            'total_items': 0
        }), 500

@app.route("/api/genres", strict_slashes=False)
def get_all_genres():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 9, type=int)
        sort_option = request.args.get('sort', type=str)
        search_query = request.args.get('search', type=str)
        subtag_filter = request.args.get('subtag', type=str)

        # Normalize subtag: empty -> None, and strip spaces
        if subtag_filter is not None:
            subtag_filter = subtag_filter.strip()
            if subtag_filter == "":
                subtag_filter = None

        valid_sort_columns = {
            "Name": "Name",
            "Instrumentation": "Instrumentation",
            "Origin": "Origin",
            "Mood": "Mood"
        }
        sort_column = valid_sort_columns.get(sort_option)
        search = f"%{search_query}%" if search_query else "%%"

        with engine.connect() as conn:

            # COUNT query: modded
            total_items = conn.execute(
    text("""
        SELECT COUNT(*) FROM genre
        WHERE
            (
                Name LIKE :search
                OR Instrumentation LIKE :search
                OR Subtag LIKE :search
                OR Origin LIKE :search
                OR Mood LIKE :search
            )
            AND (
                :subtag IS NULL
                OR LOWER(TRIM(Subtag)) = LOWER(TRIM(:subtag))
            )
    """),
    {"search": search, "subtag": subtag_filter}
).scalar()


            offset = (page - 1) * per_page
            total_pages = (total_items + per_page - 1) // per_page

            # MAIN query
            if not sort_column:
                query = text("""
    SELECT *
    FROM genre
    WHERE
        (
            Name LIKE :search
            OR Instrumentation LIKE :search
            OR Subtag LIKE :search
            OR Origin LIKE :search
            OR Mood LIKE :search
        )
        AND (
            :subtag IS NULL
            OR LOWER(TRIM(Subtag)) = LOWER(TRIM(:subtag))
        )
    ORDER BY Name ASC
    LIMIT :limit OFFSET :offset
""")

            else:
                query = text(f"""
    SELECT *
    FROM genre
    WHERE
        (
            Name LIKE :search
            OR Instrumentation LIKE :search
            OR Subtag LIKE :search
            OR Origin LIKE :search
            OR Mood LIKE :search
        )
        AND (
            :subtag IS NULL
            OR LOWER(TRIM(Subtag)) = LOWER(TRIM(:subtag))
        )
    ORDER BY {sort_column} ASC
    LIMIT :limit OFFSET :offset
""")


            genres = [
                dict(row._mapping)
                for row in conn.execute(
                    query,
                    {
                        "limit": per_page,
                        "offset": offset,
                        "search": search,
                        "subtag": subtag_filter
                    }
                )
            ]

            return jsonify({
                'genres': genres,
                'total_pages': total_pages,
                'current_page': page,
                'total_items': total_items
            })

    except Exception:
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
            genre_info = conn.execute(text("""
                SELECT genre_id, Name AS genre_name, Mood, Instrumentation, Subtag, Origin
                FROM genre
                WHERE genre_id = :id
            """), {"id": genre_id}).mappings().first()

            if not genre_info:
                return jsonify({"error": "Genre not found"}), 404

            artists = [
                dict(row._mapping)
                for row in conn.execute(text("""
                    SELECT artist_id, Name AS artist_name,
                           image_url AS artist_image, Popularity
                    FROM artist
                    WHERE genre_id = :id
                    ORDER BY Popularity DESC
                """), {"id": genre_id})
            ]

            concerts = [
                dict(row._mapping)
                for row in conn.execute(text("""
                    SELECT e.event_id, e.Event_name, e.Date, e.City,
                           e.image_url AS event_image
                    FROM event e
                    JOIN artist a ON e.artist_id = a.artist_id
                    WHERE a.genre_id = :id
                    ORDER BY e.Date ASC
                """), {"id": genre_id})
            ]

            return jsonify({
                **dict(genre_info),
                "artists": artists,
                "concerts": concerts,
                "artist_count": len(artists),
                "concert_count": len(concerts)
            })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/genres/name/<genre_name>", strict_slashes=False)
def get_genre_by_name(genre_name):
    try:
        with engine.connect() as conn:
            genre = conn.execute(text("""
                SELECT genre_id, name, reach, total, wiki_summary, wiki_content
                FROM genre
                WHERE name = :genre_name
            """), {"genre_name": genre_name}).mappings().first()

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

            artists = [
                dict(row._mapping)
                for row in conn.execute(text("""
                    SELECT artist_id, spotify_id, Name, Popularity, Language, Genre,
                           image_url, spotify_url
                    FROM artist
                    WHERE Genre = :genre_name
                    ORDER BY Popularity DESC
                    LIMIT 20
                """), {"genre_name": genre_name})
            ]

            return jsonify({
                **dict(genre),
                "related_artists": artists,
                "artist_count": len(artists)
            })

    except Exception as e:
        return jsonify({"error": str(e)}), 404

@app.route("/api/debug/genre/<int:genre_id>", strict_slashes=False)
def debug_genre(genre_id):
    try:
        with engine.connect() as conn:
            row = conn.execute(
                text("SELECT * FROM genre WHERE genre_id = :id"),
                {"id": genre_id}
            ).mappings().first()

            if row:
                return jsonify(dict(row))
            else:
                return jsonify({"error": f"No genre found for ID {genre_id}"}), 404

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
@app.get("/api/genre-counts", strict_slashes=False)
def genre_counts():
    try:
        with engine.connect() as connection:
            result = connection.execute(text("""
                select Subtag, count(*) as n
                from genre
                GROUP by Subtag
                ORDER by n DESC
            """))
            genre_counts = [{"name": row.Subtag, "value" : row.n} for row in result]
            return jsonify(genre_counts)
    except Exception as e:
        return jsonify([{"error": str(e)}])

@app.get("/api/genre-origin", strict_slashes=False)
def genre_origin():
    try:
        with engine.connect() as connection:
            result = connection.execute(text("""
                select Origin, count(*) as n
                from genre
                GROUP by Origin
                ORDER by n DESC
            """))
            genre_origin = [{"name": row.Origin, "value" : row.n} for row in result]
            return jsonify(genre_origin)
    except Exception as e:
        return jsonify([{"error": str(e)}])

@app.get("/api/concert-instrumentation", strict_slashes=False)
def concert_instrumentation():
    try:
        with engine.connect() as connection:
            result = connection.execute(text("""
                SELECT Instrumentation, COUNT(*) AS n
                FROM (
                    SELECT TRIM(j.Instrumentation) AS Instrumentation
                    FROM genre,
                    JSON_TABLE(
                        CONCAT('["', REPLACE(Instrumentation, ',', '","'), '"]'),
                        '$[*]' COLUMNS (Instrumentation VARCHAR(255) PATH '$')
                    ) AS j
                ) AS t
                GROUP BY Instrumentation
                ORDER BY n DESC
                Limit 10;
            """))
            instrumentation = [{"name": row.Instrumentation, "value" : row.n} for row in result]
            single_stack_data = {item["name"]: item["value"] for item in instrumentation}

            return jsonify(single_stack_data)
    except Exception as e:
        return jsonify([{"error": str(e)}])


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
