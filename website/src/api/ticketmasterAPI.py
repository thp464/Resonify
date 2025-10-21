from dotenv import load_dotenv
import os
from requests import get
import json

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

TICKETMASTER_API_KEY = os.environ["TICKETMASTER_API_KEY"]
BASE_URL = "https://app.ticketmaster.com/discovery/v2"

def search_events(city_code=None, state_code=None, country_code=None, keyword=None, 
                  classification_name=None, size=20, page=0, sort="date,asc"):
    """
    Args:
        city: Filter by city name
        state_code: Filter by state code ("TX")
        country_code: Filter by country code ()"US")
        keyword: Search keyword
        classification_name: Filter by classification ("music" or "sports")
        size: Number of results per page 
        page: Page number 
        sort: Sort order
    """
    url = f"{BASE_URL}/events.json"
    
    params = {
        "apikey": TICKETMASTER_API_KEY,
        "size": size,
        "page": page,
        "sort": sort,
    }
    
    if city_code:
        params["city"] = city_code
    if country_code:
        params["country"] = country_code
    if state_code:
        params["stateCode"] = state_code
    if keyword:
        params["keyword"] = keyword
    if classification_name:
        params["classificationName"] = classification_name
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result

def get_event_details(event_id):
    url = f"{BASE_URL}/events/{event_id}.json"
    params = {"apikey": TICKETMASTER_API_KEY}

    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result

def get_event_images(event_id):
    url = f"{BASE_URL}/events/{event_id}/images.json"
    params = {"apikey": TICKETMASTER_API_KEY}
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result

def search_venues(city=None, state_code=None, country_code="US", 
                  keyword=None, size=20, page=0):
    """
    Args:
        city: Filter by city name
        state_code: Filter by state code (e.g., "TX")
        country_code: Filter by country code (default: "US")
        keyword: Search keyword
        size: Number of results per page (default: 20)
        page: Page number (default: 0)
    """
    url = f"{BASE_URL}/venues.json"
    params = {
        "apikey": TICKETMASTER_API_KEY,
        "size": size,
        "page": page,
        "countryCode": country_code
    }
    
    if city:
        params["city"] = city
    if state_code:
        params["stateCode"] = state_code
    if keyword:
        params["keyword"] = keyword
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_venue_details(venue_id):
    url = f"{BASE_URL}/venues/{venue_id}.json"
    params = {"apikey": TICKETMASTER_API_KEY}
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result

def search_attractions_by_name(artist_name):
    url = f"{BASE_URL}/attractions.json"
    
    params = {
        "apikey": TICKETMASTER_API_KEY,
        "keyword": artist_name,
        "size": 10
    }
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    
    if "_embedded" in json_result and "attractions" in json_result["_embedded"]:
        return json_result["_embedded"]["attractions"]
    return []


def search_events_by_artist(artist_name, city=None, state_code=None, country_code="US", size=20, page=0):
    """
    Args:
        artist_name: Name of the artist ("Adele")
        city: Filter by city name
        state_code: Filter by state code ("TX")
        country_code: Filter by country code ("US")
        size: Number of results per page
        page: Page number
    
    """
    attractions = search_attractions_by_name(artist_name)
    
    if not attractions:
        return {"_embedded": {"events": []}, "page": {"totalElements": 0}}
    
    # Use the first match's ID
    attraction_id = attractions[0]["id"]
    
    # Step 2: Search events with that attraction ID
    url = f"{BASE_URL}/events.json"
    
    params = {
        "apikey": TICKETMASTER_API_KEY,
        "attractionId": attraction_id,
        "size": size,
        "page": page,
        "sort": "date,asc",
        "countryCode": country_code
    }
    
    if city:
        params["city"] = city
    if state_code:
        params["stateCode"] = state_code
    
    result = get(url, params=params)
    json_result = json.loads(result.content)
    return json_result
