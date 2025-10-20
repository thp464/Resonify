import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllArtists } from '../services/api';
import '../styles/model.css';

function Artists() {
  // ========================================
  // NEW: Use state to store API data
  // ========================================
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ========================================
  // NEW: Fetch artists from backend when page loads
  // ========================================
  useEffect(() => {
    async function loadArtists() {
      setLoading(true);
      const data = await fetchAllArtists();
      if (data && data.length > 0) {
        setArtists(data);
      } else {
        setError("No artists found");
      }
      setLoading(false);
    }
    loadArtists();
  }, []);

  // ========================================
  // Show loading spinner while fetching
  // ========================================
  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading artists from database...</p>
      </div>
    );
  }

  // ========================================
  // Show error if fetch failed
  // ========================================
  if (error) {
    return (
      <div className="container mt-5 pt-5">
        <div className="alert alert-danger" role="alert">
          {error}
          <br />
          <strong>Make sure:</strong>
          <ul>
            <li>Backend is running: <code>python app.py</code></li>
            <li>Database has artist data: <code>python website/src/data/artistSQL.py</code></li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4 mt-5">Artists</h1>
      <p className="text-center text-muted mb-5">
        Total: {artists.length} underserved artists
      </p>

      <div className="row g-4">
        {artists.map(artist => (
          <div key={artist.artist_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-primary">{artist.Name}</h5>
                <hr />
                <p className="mb-2">
                  <strong>Genre:</strong>{' '}
                  <Link to={`/genres/${artist.Genre}`} className="text-decoration-none">
                    {artist.Genre || 'N/A'}
                  </Link>
                </p>
                <p className="mb-2">
                  <strong>Popularity:</strong> {artist.Popularity}
                </p>
                <p className="mb-2">
                  <strong>Language:</strong> {artist.Language}
                </p>
                <p className="mb-3">
                  <strong>Upcoming Events:</strong>{' '}
                  <span className={artist['Upcoming Event'] ? 'text-success' : 'text-muted'}>
                    {artist['Upcoming Event'] ? 'Yes' : 'No'}
                  </span>
                </p>
                
                {/* ========================================
                    FIXED: Changed from /artist/1 to /artists/1
                    This now matches the route in app.jsx!
                    ======================================== */}
                <Link to={`/artists/${artist.artist_id}`} className="btn btn-primary w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Artists;