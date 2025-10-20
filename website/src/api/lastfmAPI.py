from dotenv import load_dotenv
import os
from requests import get
import json

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

LASTFM_API_KEY = os.environ["LASTFM_API_KEY"]
BASE_URL = "http://ws.audioscrobbler.com/2.0/"


def get_tag_info(tag):
    params = {
        "method": "tag.getInfo",
        "tag": tag,
        "api_key": LASTFM_API_KEY,
        "format": "json"
    }
    
    result = get(BASE_URL, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_top_tags(limit=50):
    params = {
        "method": "chart.getTopTags",
        "api_key": LASTFM_API_KEY,
        "format": "json",
        "limit": limit
    }
    
    result = get(BASE_URL, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_similar_tags(tag, limit=10):
    params = {
        "method": "tag.getSimilar",
        "tag": tag,
        "api_key": LASTFM_API_KEY,
        "format": "json",
        "limit": limit
    }
    
    result = get(BASE_URL, params=params)
    json_result = json.loads(result.content)
    return json_result

def get_top_artists_by_tag(tag, limit=50):
    params = {
        "method": "tag.getTopArtists",
        "tag": tag,
        "api_key": LASTFM_API_KEY,
        "format": "json",
        "limit": limit
    }
    
    result = get(BASE_URL, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_top_tracks_by_tag(tag, limit=50):
    params = {
        "method": "tag.getTopTracks",
        "tag": tag,
        "api_key": LASTFM_API_KEY,
        "format": "json",
        "limit": limit
    }
    
    result = get(BASE_URL, params=params)
    json_result = json.loads(result.content)
    return json_result

"""
    Helper function to extract mood-related information from a tag
    Returns tag info with focus on mood descriptors
"""
def get_genre_mood_tags(tag):
    tag_info = get_tag_info(tag)
    
    mood_data = {
        'tag': tag,
        'reach': tag_info.get('tag', {}).get('reach', 0),
        'total': tag_info.get('tag', {}).get('total', 0),
        'wiki_summary': tag_info.get('tag', {}).get('wiki', {}).get('summary', ''),
        'wiki_content': tag_info.get('tag', {}).get('wiki', {}).get('content', '')
    }
    
    return mood_data