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
  
 
  const [artist, setArtist] = useState(null);      // Stores artist data
  const [loading, setLoading] = useState(true);    
  const [error, setError] = useState(null);        

  
  useEffect(() => {
    async function loadArtist() {
      setLoading(true);
      
     
      const data = await fetchArtistById(id);
      
      if (data) {
        setArtist(data);  
      } else {
        setError("Artist not found"); 
      }
      
      setLoading(false);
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
          {/* Back button to Artists grid page */}
          <Link to="/artists" className="btn btn-outline-secondary mb-3">
            ← Back to Artists
          </Link>
          <h1 className="display-4">{artist.Name}</h1>
          <hr />
        </Col>
      </Row>

      {/* ========================================
          ARTIST DETAILS 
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
                    <Link to={`/genres/${artist.Genre}`} className="text-decoration-none">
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
              <tr>
                <th>Upcoming Events</th>
                <td>
                  {artist["Upcoming Event"] ? (
                    <span className="badge bg-success">Yes</span>
                  ) : (
                    <span className="badge bg-secondary">No</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </Col>

        {/* ========================================
            MEDIA TYPE 1: Artist Image (RUBRIC REQUIREMENT)
            Currently using placeholder - you'll replace with real Spotify images
            ======================================== */}
        <Col md={6}>
          <div className="mb-3">
            <h5>Artist Image</h5>
            <img 
              src={`https://via.placeholder.com/400x400?text=${encodeURIComponent(artist.Name)}`}
              alt={artist.Name}
              className="img-fluid rounded shadow"
            />
          </div>
        </Col>
      </Row>

      {/* ========================================
          MEDIA TYPE 2: External Link to Spotify (RUBRIC REQUIREMENT)
          ======================================== */}
      <Row className="mb-4">
        <Col>
          <h5>Listen on Spotify</h5>
          <a 
            href={`https://open.spotify.com/search/${encodeURIComponent(artist.Name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success"
          >
            Search on Spotify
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
          <Alert variant="info">
            Concert data will be available once Ticketmaster API is integrated.
          </Alert>
          {/* TODO: When you have concert data, show concert cards here:
              {relatedConcerts.map(concert => (
                <Instance_Card data={concert} type="concert" />
              ))}
          */}
        </Col>
      </Row>

      {/* ========================================
          LINK TO OTHER MODEL: Genres 
          Shows related genres for this artist
          ======================================== */}
      <Row className="mt-4">
        <Col>
          <h3>Related Genres</h3>
          {artist.Genre ? (
            <Link to={`/genres/${artist.Genre}`} className="btn btn-outline-primary">
              View {artist.Genre} Genre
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
