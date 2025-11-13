import pytest
from unittest.mock import patch, MagicMock
import json
import sys
import os

# Add the parent directory to the path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from app import app

@pytest.fixture
def client():
    """Create a test client for the Flask app"""
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

# ========================================
# HOME ENDPOINTS TESTS
# ========================================

def test_home_endpoint(client):
    """Test GET / returns success message"""
    response = client.get('/')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['message'] == 'Resonify API is running!'

def test_api_home_endpoint(client):
    """Test GET /api returns success message"""
    response = client.get('/api')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['message'] == 'Resonify API is running!'

# ========================================
# ARTIST ENDPOINTS TESTS
# ========================================

@patch('app.engine.connect')
def test_get_all_artists_success(mock_connect, client):
    """Test GET /api/artists returns paginated artists"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 50
    
    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 23,
        'spotify_id': '368rTiMKMrz3b03az6B14w',
        'Name': 'Marta Sánchez',
        'Followers': 687558,
        'Popularity': 60,
        'Language': 'Non-English',
        'Genre': 'latin pop',
        'Upcoming_Event': 0,
        'event_id': None,
        'genre_id': 41,
        'image_url': 'https://i.scdn.co/image/ab6761610000e5eb8de9b8b194622e94cc24dd66',
        'spotify_url': 'https://open.spotify.com/artist/368rTiMKMrz3b03az6B14w'
    }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_artist_row]
    ]
    
    response = client.get('/api/artists?page=1&per_page=9')
    assert response.status_code == 200
    data = json.loads(response.data)
    
    assert 'artists' in data
    assert 'total_pages' in data
    assert 'current_page' in data
    assert 'total_items' in data
    assert data['current_page'] == 1
    assert len(data['artists']) > 0
    assert data['artists'][0]['Name'] == 'Marta Sánchez'
    assert data['artists'][0]['Genre'] == 'latin pop'

@patch('app.engine.connect')
def test_get_artist_by_id_success(mock_connect, client):
    """Test GET /api/artists/<id> returns single artist with event details"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_result = MagicMock()
    mock_result.mappings.return_value.first.return_value = {
        'artist_id': 23,
        'spotify_id': '368rTiMKMrz3b03az6B14w',
        'Name': 'Marta Sánchez',
        'Followers': 687558,
        'Popularity': 60,
        'Language': 'Non-English',
        'Genre': 'latin pop',
        'Upcoming_Event': 0,
        'event_id': None,
        'genre_id': 41,
        'image_url': 'https://i.scdn.co/image/ab6761610000e5eb8de9b8b194622e94cc24dd66',
        'spotify_url': 'https://open.spotify.com/artist/368rTiMKMrz3b03az6B14w',
        'artist_image': 'https://i.scdn.co/image/ab6761610000e5eb8de9b8b194622e94cc24dd66',
        'event_image': None,
        'Event_name': None,
        'Date': None,
        'Venue_name': None,
        'City': None,
        'State': None,
        'Country': None,
        'Min_price': None,
        'Max_price': None,
        'url': None
    }
    mock_conn.execute.return_value = mock_result
    
    response = client.get('/api/artists/23')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['artist_id'] == 23
    assert data['Name'] == 'Marta Sánchez'
    assert data['Genre'] == 'latin pop'
    assert data['Followers'] == 687558
    assert 'spotify_url' in data

@patch('app.engine.connect')
def test_get_artist_by_id_not_found(mock_connect, client):
    """Test GET /api/artists/<id> with non-existent ID returns 404"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_result = MagicMock()
    mock_result.mappings.return_value.first.return_value = None
    mock_conn.execute.return_value = mock_result
    
    response = client.get('/api/artists/9999')
    assert response.status_code == 404
    data = json.loads(response.data)
    assert 'error' in data

# ========================================
# ARTIST: FILTER, SEARCH, SORT TESTS
# ========================================

@patch('app.engine.connect')
def test_get_artists_filter_genre(mock_connect, client):
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1 

    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 1,
        'Name': 'Jazz Artist',
        'Genre': 'Jazz',
        'Followers': 5000,
        'Popularity': 70
    }

    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_artist_row]
    ]

    response = client.get('/api/artists?genre=Jazz')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all(artist['Genre'] == 'Jazz' for artist in data['artists'])

@patch('app.engine.connect')
def test_get_artists_search_name(mock_connect, client):
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1

    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 2,
        'Name': 'Hip Hop Star',
        'Genre': 'Hip Hop',
        'Followers': 10000,
        'Popularity': 80
    }

    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_artist_row]
    ]

    response = client.get('/api/artists?search=Hip+Hop')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all('hip hop' in artist['Name'].lower() for artist in data['artists'])

@patch('app.engine.connect')
def test_get_artists_sort_popularity(mock_connect, client):
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 2

    mock_artist_row1 = MagicMock()
    mock_artist_row1._mapping = {
        'artist_id': 1,
        'Name': 'Artist A',
        'Popularity': 50
    }
    mock_artist_row2 = MagicMock()
    mock_artist_row2._mapping = {
        'artist_id': 2,
        'Name': 'Artist B',
        'Popularity': 80
    }

    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_artist_row1, mock_artist_row2]
    ]

    response = client.get('/api/artists?sort=Popularity')
    assert response.status_code == 200
    data = json.loads(response.data)
    popularities = [artist['Popularity'] for artist in data['artists']]
    assert popularities == sorted(popularities)


# ========================================
# CONCERT ENDPOINTS TESTS
# ========================================

@patch('app.engine.connect')
def test_get_all_concerts_success(mock_connect, client):
    """Test GET /api/concerts returns paginated concerts"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock count query
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 30
    
    # Mock concert data
    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
        'event_id': 'Z7r9jZ1A7bNJ4',
        'Event_name': 'Between Friends',
        'Date': 'Thu, 23 Oct 2025 00:00:00 GMT',
        'Venue_name': 'Trees',
        'City': 'Dallas',
        'State': 'Texas',
        'Country': 'United States Of America',
        'event_image': 'https://s1.ticketm.net/dam/a/db5/4209f830-85b7-4caa-a0bb-069394d75db5_RETINA_PORTRAIT_3_2.jpg',
        'artist_id': 72,
        'artist_name': 'BETWEEN FRIENDS',
        'artist_image': 'https://i.scdn.co/image/ab6761610000e5eb20d75570b0e6c6e124d2a3fa',
        'Genre': None,
        'genre_id': None,
        'genre_name': None
    }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_concert_row]
    ]
    
    response = client.get('/api/concerts?page=1&per_page=9')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'concerts' in data
    assert 'total_pages' in data
    assert 'current_page' in data
    assert 'total_items' in data
    assert len(data['concerts']) > 0
    assert data['concerts'][0]['Event_name'] == 'Between Friends'
    assert data['concerts'][0]['City'] == 'Dallas'

@patch('app.engine.connect')
def test_get_concert_by_id_success(mock_connect, client):
    """Test GET /api/concerts/<id> returns single concert with full details"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_result = MagicMock()
    mock_result.mappings.return_value.first.return_value = {
        'event_id': 'Z7r9jZ1A7bNJ4',
        'Event_name': 'Between Friends',
        'Date': 'Thu, 23 Oct 2025 00:00:00 GMT',
        'Venue_name': 'Trees',
        'City': 'Dallas',
        'State': 'Texas',
        'Country': 'United States Of America',
        'Min_price': None,
        'Max_price': None,
        'url': 'https://www.ticketmaster.com/event/Z7r9jZ1A7bNJ4',
        'event_image': 'https://s1.ticketm.net/dam/a/db5/4209f830-85b7-4caa-a0bb-069394d75db5_RETINA_PORTRAIT_3_2.jpg',
        'artist_id': 72,
        'artist_name': 'BETWEEN FRIENDS',
        'artist_image': 'https://i.scdn.co/image/ab6761610000e5eb20d75570b0e6c6e124d2a3fa',
        'Popularity': 60,
        'Language': 'Non-English',
        'spotify_url': 'https://open.spotify.com/artist/2HkSsS8O2U2gPhnCGVN5vn',
        'Genre': None,
        'genre_id': None,
        'genre_name': None,
        'Instrumentation': None,
        'Mood': None,
        'Origin': None
    }
    mock_conn.execute.return_value = mock_result
    
    response = client.get('/api/concerts/Z7r9jZ1A7bNJ4')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['event_id'] == 'Z7r9jZ1A7bNJ4'
    assert data['Event_name'] == 'Between Friends'
    assert data['City'] == 'Dallas'
    assert data['Venue_name'] == 'Trees'
    assert 'artist_name' in data

@patch('app.engine.connect')
def test_get_concert_by_id_not_found(mock_connect, client):
    """Test GET /api/concerts/<id> with non-existent ID returns 404"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_result = MagicMock()
    mock_result.mappings.return_value.first.return_value = None
    mock_conn.execute.return_value = mock_result
    
    response = client.get('/api/concerts/nonexistent')
    assert response.status_code == 404
    data = json.loads(response.data)
    assert 'error' in data

# ========================================
# CONCERTS: FILTER, SEARCH, SORT TESTS
# ========================================

@patch('app.engine.connect')
def test_get_concerts_filter_city(mock_connect, client):
    """Test filtering concerts by City"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1

    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
        'event_id': 'test1',
        'Event_name': 'Rock Night',
        'City': 'Dallas'
    }

    mock_conn.execute.side_effect = [mock_count_result, [mock_concert_row]]

    response = client.get('/api/concerts?city=Dallas')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all(concert['City'] == 'Dallas' for concert in data['concerts'])


@patch('app.engine.connect')
def test_get_concerts_search_name(mock_connect, client):
    """Test searching concerts by Event_name"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1

    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
        'event_id': 'test2',
        'Event_name': 'Hip Hop Live',
        'City': 'NYC'
    }

    mock_conn.execute.side_effect = [mock_count_result, [mock_concert_row]]

    response = client.get('/api/concerts?search=Hip+Hop')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all('hip hop' in concert['Event_name'].lower() for concert in data['concerts'])


@patch('app.engine.connect')
def test_get_concerts_sort_date(mock_connect, client):
    """Test sorting concerts by Date"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 2

    mock_concert_row1 = MagicMock()
    mock_concert_row1._mapping = {'event_id': '1', 'Event_name': 'Concert A', 'Date': '2025-10-23'}
    mock_concert_row2 = MagicMock()
    mock_concert_row2._mapping = {'event_id': '2', 'Event_name': 'Concert B', 'Date': '2025-11-01'}

    mock_conn.execute.side_effect = [mock_count_result, [mock_concert_row1, mock_concert_row2]]

    response = client.get('/api/concerts?sort=Date')
    assert response.status_code == 200
    data = json.loads(response.data)
    dates = [concert['Date'] for concert in data['concerts']]
    assert dates == sorted(dates)


# ========================================
# GENRE ENDPOINTS TESTS
# ========================================

@patch('app.engine.connect')
def test_get_all_genres_success(mock_connect, client):
    """Test GET /api/genres returns paginated genres"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock count query
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 99
    
    # Mock genre data
    mock_genre_row = MagicMock()
    mock_genre_row._mapping = {
        'genre_id': 22,
        'Name': 'drum and bass',
        'Mood': 'Energetic',
        'Instrumentation': 'Synthesizer, Bass, Drums',
        'Subtag': 'Electronic',
        'Origin': 'UK'
    }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_genre_row]
    ]
    
    response = client.get('/api/genres?page=1&per_page=9')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'genres' in data
    assert 'total_pages' in data
    assert 'current_page' in data
    assert 'total_items' in data
    assert len(data['genres']) > 0
    assert data['genres'][0]['Name'] == 'drum and bass'
    assert data['genres'][0]['Mood'] == 'Energetic'

@patch('app.engine.connect')
def test_get_genre_by_id_success(mock_connect, client):
    """Test GET /api/genres/<id> returns genre with artists and concerts"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock genre data
    mock_genre_result = MagicMock()
    mock_genre_result.mappings.return_value.first.return_value = {
        'genre_id': 22,
        'genre_name': 'drum and bass',
        'Mood': 'Energetic',
        'Instrumentation': 'Synthesizer, Bass, Drums',
        'Subtag': 'Electronic',
        'Origin': 'UK'
    }
    
    # Mock artists
    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 1,
        'artist_name': 'High Contrast',
        'artist_image': 'https://i.scdn.co/image/test.jpg',
        'Popularity': 52
    }
    
    # Mock concerts
    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
        'event_id': 'rZ7HnEZ1Aff38K',
        'Event_name': 'Joe Goddard',
        'Date': 'Sat, 01 Nov 2025 00:00:00 GMT',
        'City': 'Denver',
        'event_image': 'https://s1.ticketm.net/dam/test.jpg'
    }
    
    mock_conn.execute.side_effect = [
        mock_genre_result,
        [mock_artist_row],
        [mock_concert_row]
    ]
    
    response = client.get('/api/genres/22')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['genre_id'] == 22
    assert data['genre_name'] == 'drum and bass'
    assert 'artists' in data
    assert 'concerts' in data
    assert 'artist_count' in data
    assert 'concert_count' in data

@patch('app.engine.connect')
def test_get_genre_by_id_not_found(mock_connect, client):
    """Test GET /api/genres/<id> with non-existent ID returns 404"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_result = MagicMock()
    mock_result.mappings.return_value.first.return_value = None
    mock_conn.execute.return_value = mock_result
    
    response = client.get('/api/genres/9999')
    assert response.status_code == 404
    data = json.loads(response.data)
    assert 'error' in data

@patch('app.engine.connect')
def test_get_genre_by_name_success(mock_connect, client):
    """Test GET /api/genres/name/<name> returns genre by name"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock genre result
    mock_genre_result = MagicMock()
    mock_genre_result.mappings.return_value.first.return_value = {
        'genre_id': 1,
        'name': 'rock',
        'reach': 1000,
        'total': 5000,
        'wiki_summary': 'Rock music summary',
        'wiki_content': 'Full content'
    }
    
    # Mock related artists
    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 1,
        'spotify_id': 'test123',
        'Name': 'Rock Artist',
        'Popularity': 70,
        'Language': 'English',
        'Genre': 'rock',
        'image_url': 'https://i.scdn.co/image/test.jpg',
        'spotify_url': 'https://open.spotify.com/artist/test123'
    }
    
    mock_conn.execute.side_effect = [
        mock_genre_result,
        [mock_artist_row]
    ]
    
    response = client.get('/api/genres/name/rock')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['name'] == 'rock'
    assert 'related_artists' in data
    assert len(data['related_artists']) > 0

@patch('app.engine.connect')
def test_get_genre_by_name_not_found(mock_connect, client):
    """Test GET /api/genres/name/<name> with non-existent name returns 200 with empty data"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_genre_result = MagicMock()
    mock_genre_result.mappings.return_value.first.return_value = None
    
    mock_conn.execute.return_value = mock_genre_result
    
    response = client.get('/api/genres/name/nonexistent-genre')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['name'] == 'nonexistent-genre'
    assert data['artist_count'] == 0
    assert data['reach'] == 0
    assert data['total'] == 0
    assert data['related_artists'] == []

# ========================================
# GENRES: FILTER, SEARCH, SORT TESTS
# ========================================

@patch('app.engine.connect')
def test_get_genres_filter_origin(mock_connect, client):
    """Test filtering genres by Origin"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1

    mock_genre_row = MagicMock()
    mock_genre_row._mapping = {
        'genre_id': 1,
        'Name': 'drum and bass',
        'Origin': 'UK',
        'Mood': 'Energetic'
    }

    mock_conn.execute.side_effect = [mock_count_result, [mock_genre_row]]

    response = client.get('/api/genres?origin=UK')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all(genre['Origin'] == 'UK' for genre in data['genres'])


@patch('app.engine.connect')
def test_get_genres_search_name(mock_connect, client):
    """Test searching genres by name"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 1

    mock_genre_row = MagicMock()
    mock_genre_row._mapping = {
        'genre_id': 2,
        'Name': 'rock',
        'Origin': 'USA'
    }

    mock_conn.execute.side_effect = [mock_count_result, [mock_genre_row]]

    response = client.get('/api/genres?search=rock')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert all('rock' in genre['Name'].lower() for genre in data['genres'])


@patch('app.engine.connect')
def test_get_genres_sort_name(mock_connect, client):
    """Test sorting genres by Name"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn

    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 2

    mock_genre_row1 = MagicMock()
    mock_genre_row1._mapping = {'genre_id': 1, 'Name': 'Jazz'}
    mock_genre_row2 = MagicMock()
    mock_genre_row2._mapping = {'genre_id': 2, 'Name': 'Rock'}

    mock_conn.execute.side_effect = [mock_count_result, [mock_genre_row1, mock_genre_row2]]

    response = client.get('/api/genres?sort=Name')
    assert response.status_code == 200
    data = json.loads(response.data)
    names = [genre['Name'] for genre in data['genres']]
    assert names == sorted(names)



# ========================================
# PARAMETRIZED TESTS 
# ========================================

@pytest.mark.parametrize("endpoint,response_key", [
    ('/api/artists', 'artists'),
    ('/api/concerts', 'concerts'),
    ('/api/genres', 'genres')
])
@patch('app.engine.connect')
def test_pagination_parameters(mock_connect, client, endpoint, response_key):
    """Test that all collection endpoints accept pagination parameters"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock count result
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 100
    
    # Create complete mock data based on endpoint type
    mock_row = MagicMock()
    if endpoint == '/api/artists':
        mock_row._mapping = {
            'artist_id': 1,
            'spotify_id': 'test123',
            'Name': 'Test Artist',
            'Followers': 1000,
            'Popularity': 50,
            'Language': 'English',
            'Genre': 'rock',
            'Upcoming_Event': 0,
            'event_id': None,
            'genre_id': 1,
            'image_url': 'https://test.com/image.jpg',
            'spotify_url': 'https://open.spotify.com/artist/test123'
        }
    elif endpoint == '/api/concerts':
        mock_row._mapping = {
            'event_id': 'test123',
            'Event_name': 'Test Concert',
            'Date': 'Thu, 23 Oct 2025 00:00:00 GMT',
            'Venue_name': 'Test Venue',
            'City': 'Test City',
            'State': 'Test State',
            'Country': 'Test Country',
            'event_image': 'https://test.com/event.jpg',
            'artist_id': 1,
            'artist_name': 'Test Artist',
            'artist_image': 'https://test.com/artist.jpg',
            'genre_id': 1,
            'genre_name': 'rock',
            'Genre': 'rock'
        }
    else:  # genres
        mock_row._mapping = {
            'genre_id': 1,
            'Name': 'Test Genre',
            'Mood': 'Happy',
            'Instrumentation': 'Guitar',
            'Subtag': 'Rock',
            'Origin': 'USA'
        }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_row]
    ]
    
    response = client.get(f'{endpoint}?page=2&per_page=15')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'total_pages' in data
    assert 'current_page' in data
    assert 'total_items' in data
    assert response_key in data
    assert data['current_page'] == 2

@pytest.mark.parametrize("endpoint", [
    '/api/artists',
    '/api/concerts', 
    '/api/genres'
])
@patch('app.engine.connect')
def test_default_pagination(mock_connect, client, endpoint):
    """Test default pagination values when not specified"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 50
    
    mock_row = MagicMock()
    # Provide proper mock data based on endpoint
    if endpoint == '/api/artists':
        mock_row._mapping = {
            'artist_id': 1, 
            'spotify_id': 'test', 
            'Name': 'Test',
            'Followers': 1000, 
            'Popularity': 50, 
            'Language': 'English',
            'Genre': 'rock', 
            'Upcoming_Event': 0, 
            'event_id': None,
            'genre_id': 1, 
            'image_url': 'https://test.com/img.jpg',
            'spotify_url': 'https://open.spotify.com/artist/test'
        }
    elif endpoint == '/api/concerts':
        mock_row._mapping = {
            'event_id': 'test', 
            'Event_name': 'Test', 
            'Date': 'Thu, 23 Oct 2025 00:00:00 GMT',
            'Venue_name': 'Venue', 
            'City': 'City', 
            'State': 'State', 
            'Country': 'Country',
            'event_image': 'https://test.com/img.jpg', 
            'artist_id': 1, 
            'artist_name': 'Artist',
            'artist_image': 'https://test.com/img.jpg', 
            'genre_id': 1, 
            'genre_name': 'rock', 
            'Genre': 'rock'
        }
    else:
        mock_row._mapping = {
            'genre_id': 1, 
            'Name': 'Test', 
            'Mood': 'Happy',
            'Instrumentation': 'Guitar', 
            'Subtag': 'Rock', 
            'Origin': 'USA'
        }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_row]
    ]
    
    response = client.get(endpoint)
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['current_page'] == 1  # Default page

# ========================================
# ERROR HANDLING TESTS
# ========================================

@patch('app.engine.connect')
def test_database_connection_error(mock_connect, client):
    """Test handling of database connection errors"""
    mock_connect.side_effect = Exception("Database connection failed")
    
    response = client.get('/api/artists')
    assert response.status_code == 500
    data = json.loads(response.data)
    assert 'error' in data

@pytest.mark.parametrize("invalid_page,expected_status", [
    (0, 200),    # Flask converts 0 to int, query runs with offset -9 (might return empty or error)
    (-1, 200),   # Flask converts -1 to int, query runs with offset -18 (might return empty or error)  
    ('abc', 200) # Flask defaults to 1 because 'abc' can't convert to int
])
@patch('app.engine.connect')
def test_invalid_page_parameter(mock_connect, client, invalid_page, expected_status):
    """Test handling of invalid page parameters"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    # Mock the database response for when the query succeeds
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 50
    
    mock_row = MagicMock()
    mock_row._mapping = {
        'artist_id': 1,
        'spotify_id': 'test',
        'Name': 'Test',
        'Followers': 1000,
        'Popularity': 50,
        'Language': 'English',
        'Genre': 'rock',
        'Upcoming_Event': 0,
        'event_id': None,
        'genre_id': 1,
        'image_url': 'https://test.com/img.jpg',
        'spotify_url': 'https://open.spotify.com/artist/test'
    }
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_row]
    ]
    
    response = client.get(f'/api/artists?page={invalid_page}')
    assert response.status_code == expected_status
    
    # For valid responses, verify structure
    if response.status_code == 200:
        data = json.loads(response.data)
        assert 'artists' in data
        assert 'current_page' in data