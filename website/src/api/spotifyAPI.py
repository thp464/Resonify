# api/spotifyAPI.py
from dotenv import load_dotenv
import os
import base64
from requests import post, get
import json
import random

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

CLIENT_ID = os.environ["SPOTIFY_CLIENT_ID"]
CLIENT_SECRET = os.environ["SPOTIFY_CLIENT_SECRET"]

MAX_POPULARITY = 50

def get_access_token():
    auth_string = CLIENT_ID + ":" + CLIENT_SECRET
    auth_bytes = auth_string.encode("utf-8")
    auth_base64  = str(base64.b64encode(auth_bytes), "utf-8")

    url = "https://accounts.spotify.com/api/token"
    headers = {
        "Authorization": "Basic " + auth_base64,
        "Content-Type": "application/x-www-form-urlencoded"
    }
    data = {
        "grant_type": "client_credentials",
    }

    result = post(url, headers=headers, data=data)
    json_result = json.loads(result.content)
    token = json_result["access_token"]
    return token

def get_auth_header(token):
    return {"Authorization": "Bearer " + token}


def get_random_artists(token, sample_size=50, q="a"):
    url = "https://api.spotify.com/v1/search"
    headers = get_auth_header(token)

    # Pick a random letter to search for
    random_letter = random.choice("abcdefghijklmnopqrstuvwxyz")

    # Random offset between 0 and 1000 (Spotify max)
    offset = random.randint(300, 500)

    params = {
        "q": random_letter,  # searches all artists containing this letter
        "type": "artist",
        "limit": sample_size,
        "offset": offset
    }

    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    return json_result

def get_artists_followers(token, artist_name):
    url = f"https://api.spotify.com/v1/search?q={artist_name}"

    headers = get_auth_header(token)
    params = {
        "q": artist_name,
        "type": "artist",
        "limit": 1
    }

    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    followers = json_result.get('artists', {}).get('items', [])[0].get('followers', {}).get('total', 0)
    return followers

def get_artist_details(token, artist_name):
    url = f"https://api.spotify.com/v1/search?q={artist_name}"

    headers = get_auth_header(token)
    params = {
        "q": artist_name,
        "type": "artist",
        "limit": 1
    }

    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    return json_result