import os
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

def getGenreTypeCount(engine):
    try:
        with engine.connect() as connection:
            result = connection.execute(text("""
                select Subtag, count(*) as n
                from genre
                GROUP by Subtag
                ORDER by n DESC
            """))
            genre_counts = [{"name": row["Subtag"], "value" : row["n"]} for row in result]
            return genre_counts
    except Exception as e:
        return [{"error": str(e)}]
    
def getGenreOrigin(engine):
    try:
        with engine.connect() as connection:
            result = connection.execute(text("""
                select Origin, count(*) as n
                from genre
                GROUP by Origin
                ORDER by n DESC
            """))
            genre_origin = [{"name": row["Origin"], "value" : row["n"]} for row in result]
            return genre_origin
    except Exception as e:
        return [{"error": str(e)}]
    
def getConcertInstrumentation(engine):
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
            instrumentation = [{"name": row["Instrumentation"], "value" : row["n"]} for row in result]
            single_stack_data = {item["name"]: item["value"] for item in instrumentation}

            return single_stack_data
    except Exception as e:
        return [{"error": str(e)}]
    
