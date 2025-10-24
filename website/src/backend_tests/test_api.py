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
    assert data['current_page'] == 1
    assert len(data['artists']) > 0
    assert data['artists'][0]['Name'] == 'Marta Sánchez'
    assert data['artists'][0]['Genre'] == 'latin pop'

@patch('app.engine.connect')
def test_get_artist_by_id_success(mock_connect, client):
    """Test GET /api/artists/<id> returns single artist"""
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
        'artist_image': 'https://i.scdn.co/image/ab6761610000e5eb8de9b8b194622e94cc24dd66',
        'event_image': None,
        'spotify_url': 'https://open.spotify.com/artist/368rTiMKMrz3b03az6B14w'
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
# CONCERT ENDPOINTS TESTS
# ========================================

@patch('app.engine.connect')
def test_get_all_concerts_success(mock_connect, client):
    """Test GET /api/concerts returns paginated concerts"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 30
    
    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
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
        'Name': 'BETWEEN FRIENDS',
        'Followers': 322807,
        'Popularity': 60,
        'Language': 'Non-English',
        'Genre': 'undefined',
        'Upcoming_Event': 1,
        'genre_id': None,
        'image_url': 'https://i.scdn.co/image/ab6761610000e5eb20d75570b0e6c6e124d2a3fa',
        'spotify_id': '2HkSsS8O2U2gPhnCGVN5vn',
        'spotify_url': 'https://open.spotify.com/artist/2HkSsS8O2U2gPhnCGVN5vn'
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
    assert len(data['concerts']) > 0
    assert data['concerts'][0]['Event_name'] == 'Between Friends'
    assert data['concerts'][0]['City'] == 'Dallas'

@patch('app.engine.connect')
def test_get_concert_by_id_success(mock_connect, client):
    """Test GET /api/concerts/<id> returns single concert"""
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
        'Name': 'BETWEEN FRIENDS',
        'Followers': 322807,
        'Popularity': 60,
        'Language': 'Non-English',
        'Genre': 'undefined',
        'Upcoming_Event': 1,
        'genre_id': None,
        'spotify_id': '2HkSsS8O2U2gPhnCGVN5vn',
        'spotify_url': 'https://open.spotify.com/artist/2HkSsS8O2U2gPhnCGVN5vn'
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

# ========================================
# GENRE ENDPOINTS TESTS
# ========================================

@patch('app.engine.connect')
def test_get_all_genres_success(mock_connect, client):
    """Test GET /api/genres returns paginated genres"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 20
    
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
    assert len(data['genres']) > 0
    assert data['genres'][0]['Name'] == 'drum and bass'
    assert data['genres'][0]['Mood'] == 'Energetic'

@patch('app.engine.connect')
def test_get_genre_by_id_success(mock_connect, client):
    """Test GET /api/genres/<id> returns genre with artists"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_genre_result = MagicMock()
    mock_genre_result.mappings.return_value.first.return_value = {
        'genre_id': 22,
        'genre_name': 'drum and bass',
        'Mood': 'Energetic',
        'Instrumentation': 'Synthesizer, Bass, Drums',
        'Subtag': 'Electronic',
        'Origin': 'UK'
    }
    
    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 1,
        'spotify_id': '368rTiMKMrz3b03az6B14w',
        'Name': 'DnB Artist',
        'Popularity': 85,
        'Language': 'English',
        'Genre': 'drum and bass',
        'image_url': 'https://i.scdn.co/image/test.jpg',
        'spotify_url': 'https://open.spotify.com/artist/test'
    }

    mock_concert_row = MagicMock()
    mock_concert_row._mapping = {
        'event_id': 5,
        'Event_name': 'Bass Festival',
        'Date': '2025-11-01',
        'City': 'London',
        'event_image': 'https://i.scdn.co/image/concert.jpg'
    }
    
    mock_conn.execute.side_effect = [
        mock_genre_result,
        [mock_artist_row]
    ]
    
    response = client.get('/api/genres/22')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert data['genre_id'] == 22
    assert data['genre_name'] == 'drum and bass'
    assert data['Mood'] == 'Energetic'
    assert data['Origin'] == 'UK'
    assert 'artists' in data
    assert 'artist_count' in data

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

@patch('app.engine.connect')
def test_get_genre_by_name_success(mock_connect, client):
    """Test GET /api/genres/name/<name> returns genre by name"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_genre_result = MagicMock()
    mock_genre_result.mappings.return_value.first.return_value = {
        'genre_id': 1,
        'name': 'rock',
        'reach': 1000,
        'total': 5000,
        'wiki_summary': 'Rock music summary',
        'wiki_content': 'Full content'
    }
    
    mock_artist_row = MagicMock()
    mock_artist_row._mapping = {
        'artist_id': 1,
        'Name': 'Rock Artist',
        'Genre': 'rock'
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

# ========================================
# PARAMETRIZED TESTS 
# ========================================

@pytest.mark.parametrize("endpoint", [
    '/api/artists',
    '/api/concerts',
    '/api/genres'
])
@patch('app.engine.connect')
def test_pagination_parameters(mock_connect, client, endpoint):
    """Test that all collection endpoints accept pagination parameters"""
    mock_conn = MagicMock()
    mock_connect.return_value.__enter__.return_value = mock_conn
    
    mock_count_result = MagicMock()
    mock_count_result.scalar.return_value = 100
    
    mock_row = MagicMock()
    mock_row._mapping = {'id': 1, 'name': 'Test'}
    
    mock_conn.execute.side_effect = [
        mock_count_result,
        [mock_row]
    ]
    
    response = client.get(f'{endpoint}?page=2&per_page=15')
    assert response.status_code == 200
    data = json.loads(response.data)
    assert 'total_pages' in data
    assert 'current_page' in data