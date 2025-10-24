import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap';
import { fetchArtistById } from '../services/api';

// ========================================
// THIS IS YOUR MAIN INSTANCE PAGE COMPONENT
// Replaces: artist1.jsx, artist2.jsx, artist3.jsx
// Works for: ANY artist ID dynamically
// ========================================

function ArtistPage() {
  
  const { id } = useParams();
  
  const [artist, setArtist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadArtist() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchArtistById(id);
        if (data) {
          setArtist(data);
        } else {
          setError("Artist not found");
        }
      } catch (err) {
        setError("Failed to load artist data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadArtist();
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error || !artist) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error || "Artist not found"}</Alert>
        <Link to="/artists" className="btn btn-primary">Back to Artists</Link>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      
      {/* ========================================
          HEADER SECTION
          ======================================== */}
      <Row>
        <Col>
          <Link to="/artists" className="btn btn-outline-secondary mb-3">
            ← Back to Artists
          </Link>
          <h1 className="display-4">{artist.Name}</h1>
          <hr />
        </Col>
      </Row>

      {/* ========================================
          ARTIST DETAILS (5+ ATTRIBUTES)
          ======================================== */}
      <Row className="mb-4">
        <Col md={6}>
          <h3>Artist Information</h3>
          <table className="table table-bordered">
            <tbody>
              {/* ATTRIBUTE 1: Name */}
              <tr>
                <th>Name</th>
                <td>{artist.Name}</td>
              </tr>
              
              {/* ATTRIBUTE 2: Genre (+ link to genre page) */}
              <tr>
                <th>Genre</th>
                <td>
                  {artist.Genre ? (
                    <Link to={`/genres/${artist.genre_id}`} className="text-decoration-none">
                      {artist.Genre}
                    </Link>
                  ) : "N/A"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 3: Popularity */}
              <tr>
                <th>Popularity</th>
                <td>{artist.Popularity || "N/A"}</td>
              </tr>
              
              {/* ATTRIBUTE 4: Language */}
              <tr>
                <th>Language</th>
                <td>{artist.Language || "N/A"}</td>
              </tr>
              
              {/* ATTRIBUTE 5: Upcoming Events */}
              {/* FIXED: Changed from artist["Upcoming Event"] to artist.Upcoming_Event */}
              <tr>
                <th>Upcoming Events</th>
                <td>
                  {artist.Upcoming_Event ? (
                    <span className="badge bg-success">Yes</span>
                  ) : (
                    <span className="badge bg-secondary">No</span>
                  )}
                </td>
              </tr>
              
              {/* ATTRIBUTE 6: Spotify ID (bonus) */}
              <tr>
                <th>Spotify ID</th>
                <td>
                  <code className="text-muted">{artist.spotify_id || "N/A"}</code>
                </td>
              </tr>
            </tbody>
          </table>
        </Col>

        {/* ========================================
            MEDIA TYPE 1: Real Spotify Artist Image
            FIXED: Now uses artist.image_url from database
            ======================================== */}
        <Col md={6}>
          <div className="mb-3">
            <h5>Artist Image</h5>
            <img 
              src={artist.artist_image || `https://via.placeholder.com/400x400?text=${encodeURIComponent(artist.Name)}`}
              alt={artist.Name}
              className="img-fluid rounded shadow"
            />
          </div>
        </Col>
      </Row>

      {/* ========================================
          MEDIA TYPE 2: External Link to Spotify
          FIXED: Now uses artist.spotify_url for direct link
          ======================================== */}
      <Row className="mb-4">
        <Col>
          <h5>Listen on Spotify</h5>
          <a 
            href={artist.spotify_url || `https://open.spotify.com/search/${encodeURIComponent(artist.Name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success"
          >
            Open in Spotify
          </a>
        </Col>
      </Row>

      {/* ========================================
          LINK TO OTHER MODEL: Concerts 
          Shows related concerts for this artist
          ======================================== */}
      <Row className="mt-5">
        <Col>
          <h3>Upcoming Concerts</h3>
            <div className="d-flex flex-wrap gap-2">
              { artist.Upcoming_Event ?
                <Link 
                  to={`/concerts/${artist.event_id}`}
                  className="btn btn-outline-primary"
                >
                  {artist.Event_name || "View Concert"}
                  {console.log(artist)}
                </Link> :
                <span>No upcoming concerts available.</span>
              }
              
            </div>          
        </Col>
      </Row>

      {/* ========================================
          LINK TO OTHER MODEL: Genres 
          Shows related genres for this artist
          ======================================== */}
      <Row className="mt-4">
        <Col>
          <h3>Related Genres</h3>
          {artist.genre_id != null? (
            <Link to={`/genres/${artist.genre_id}`} className="btn btn-outline-primary">
             {artist.Genre}
            </Link>
          ) : (
            <Alert variant="info">No genre information available.</Alert>
          )}
        </Col>
      </Row>
      
    </Container>
  );
}

export default ArtistPage;