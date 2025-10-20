# api/eventbriteAPI.py
from dotenv import load_dotenv
import os
from requests import get
import json

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

EVENTBRITE_TOKEN = os.environ["EVENTBRITE_TOKEN"]
BASE_URL = "https://www.eventbriteapi.com/v3"


def get_auth_header():
    return {"Authorization": f"Bearer {EVENTBRITE_TOKEN}"}


def search_events(location_address=None, location_within=None, 
                  categories=None, q=None, sort_by="date", page=1):
    """    
    Args:
        location_address: Location to search ("Austin, TX")
        location_within: Radius to search ("10km" or "5mi")
        categories: Category ID (103 = Music)
        q: Search query/keyword
        sort_by: Sort order ("date", "distance", "best")
        page: Page number
    """
    url = f"{BASE_URL}/events/search/"

    headers = get_auth_header()
    
    params = {
        "sort_by": sort_by,
        "page": page
    }

    if location_address:
        params["location.address"] = location_address
    if location_within:
        params["location.within"] = location_within
    if categories:
        params["categories"] = categories
    if q:
        params["q"] = q
    
    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_event_details(event_id):
    url = f"{BASE_URL}/events/{event_id}/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result


def get_event_ticket_classes(event_id):
    url = f"{BASE_URL}/events/{event_id}/ticket_classes/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result


def get_venue_details(venue_id):
    url = f"{BASE_URL}/venues/{venue_id}/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result


def get_categories():
    url = f"{BASE_URL}/categories/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result


def get_subcategories(category_id):
    url = f"{BASE_URL}/categories/{category_id}/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result


def search_music_events(location="Austin, TX", radius="25mi", 
                        keyword=None, page=1):
    return search_events(
        location_address=location,
        location_within=radius,
        categories="103",  # 103 = Music category
        q=keyword,
        sort_by="date",
        page=page
    )