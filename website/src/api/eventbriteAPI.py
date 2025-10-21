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
                  categories=None, q=None, sort_by="date", page=1,
                  price_filter=None, expand=None):
    """
    Args:
        location_address: Location to search ("Austin, TX")
        location_within: Radius to search ("10km" or "5mi")
        categories: Category ID (103 = Music)
        q: Search query/keyword
        sort_by: Sort order ("date", "distance", "best")
        page: Page number
        price_filter: Filter by price ("free" or "paid")
        expand: Additional data to include ("venue,ticket_availability")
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
    if price_filter:
        params["price"] = price_filter
    if expand:
        params["expand"] = expand
    
    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_event_details(event_id, expand=None):
    url = f"{BASE_URL}/events/{event_id}/"
    headers = get_auth_header()
    
    params = {}
    if expand:
        params["expand"] = expand
    
    result = get(url, headers=headers, params=params)
    json_result = json.loads(result.content)
    return json_result


def get_event_ticket_classes(event_id):
    url = f"{BASE_URL}/events/{event_id}/ticket_classes/"
    headers = get_auth_header()
    
    result = get(url, headers=headers)
    json_result = json.loads(result.content)
    return json_result

"""
Returns:
Dict with min_price, max_price, currency, is_free, ticket_types
"""
def get_event_price_info(event_id):
    tickets = get_event_ticket_classes(event_id)
    
    if "ticket_classes" not in tickets or len(tickets["ticket_classes"]) == 0:
        return {
            "min_price": None,
            "max_price": None,
            "currency": "USD",
            "is_free": False,
            "ticket_types": []
        }
    
    prices = []
    ticket_types = []
    has_free = False
    
    for ticket in tickets["ticket_classes"]:
        ticket_info = {
            "name": ticket.get("name"),
            "price": None,
            "free": ticket.get("free", False),
            "available": ticket.get("on_sale_status") == "AVAILABLE",
            "quantity_sold": ticket.get("quantity_sold", 0),
            "quantity_total": ticket.get("quantity_total", 0)
        }
        
        if ticket.get("free", False):
            has_free = True
            ticket_info["price"] = 0.0
        elif "cost" in ticket and ticket["cost"]:
            # Convert cents to dollars
            price = ticket["cost"]["value"] / 100
            prices.append(price)
            ticket_info["price"] = price
        
        ticket_types.append(ticket_info)
    
    currency = "USD"
    if tickets["ticket_classes"] and "cost" in tickets["ticket_classes"][0]:
        currency = tickets["ticket_classes"][0]["cost"].get("currency", "USD")
    
    return {
        "min_price": min(prices) if prices else (0.0 if has_free else None),
        "max_price": max(prices) if prices else (0.0 if has_free else None),
        "currency": currency,
        "is_free": has_free and len(prices) == 0,
        "ticket_types": ticket_types
    }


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
                        keyword=None, page=1, price_filter=None,
                        include_ticket_info=True):
    """    
    Args:
        location: Location to search
        radius: Search radius
        keyword: Search keyword
        page: Page number
        price_filter: "free" or "paid"
        include_ticket_info: Whether to expand with ticket availability
    """
    expand = "venue,ticket_availability" if include_ticket_info else None
    
    return search_events(
        location_address=location,
        location_within=radius,
        categories="103",  # 103 = Music category
        q=keyword,
        sort_by="date",
        page=page,
        price_filter=price_filter,
        expand=expand
    )

def search_events_with_prices(location="Austin, TX", radius="25mi",
                              min_price=None, max_price=None, page=1):
    """
    Args:
        location: Location to search
        radius: Search radius
        min_price: Minimum ticket price (USD)
        max_price: Maximum ticket price (USD)
        page: Page number
    """
    # Get events with ticket info
    events = search_music_events(
        location=location,
        radius=radius,
        page=page,
        include_ticket_info=True
    )
    
    if "events" not in events:
        return []
    
    filtered_events = []
    
    for event in events["events"]:
        # Check if event has ticket_availability in expanded data
        if "ticket_availability" in event:
            ticket_avail = event["ticket_availability"]
            
            # Check if it's free
            is_free = ticket_avail.get("is_free", False)
            
            # Get min/max price from ticket_availability
            min_ticket_price = ticket_avail.get("minimum_ticket_price")
            max_ticket_price = ticket_avail.get("maximum_ticket_price")
            
            # Convert prices from cents to dollars if they exist
            if min_ticket_price and "major_value" in min_ticket_price:
                event_min = float(min_ticket_price["major_value"])
            else:
                event_min = 0.0 if is_free else None
            
            if max_ticket_price and "major_value" in max_ticket_price:
                event_max = float(max_ticket_price["major_value"])
            else:
                event_max = 0.0 if is_free else None
            
            # Apply price filters
            if min_price is not None and event_max is not None:
                if event_max < min_price:
                    continue
            
            if max_price is not None and event_min is not None:
                if event_min > max_price:
                    continue
            
            # Add price info to event
            event["price_info"] = {
                "min_price": event_min,
                "max_price": event_max,
                "is_free": is_free,
                "currency": min_ticket_price.get("currency", "USD") if min_ticket_price else "USD"
            }
            
            filtered_events.append(event)
    
    return filtered_events