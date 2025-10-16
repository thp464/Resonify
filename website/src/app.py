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

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
