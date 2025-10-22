import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Card } from 'react-bootstrap';
import { fetchGenreByName } from '../services/api';

function GenrePage() {
  const { id } = useParams();
  
  const [genre, setGenre] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadGenre() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchGenreByName(id);
        
        if (data) {
          setGenre(data);
        } else {
          setError("Genre not found");
        }
      } catch (err) {
        setError("Failed to load genre data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadGenre();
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

  if (error || !genre) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error || "Genre not found"}</Alert>
        <Link to="/genres" className="btn btn-primary">Back to Genres</Link>
      </Container>
    );
  }

  const cleanSummary = genre.wiki_summary ? genre.wiki_summary.replace(/<a[^>]*>.*?<\/a>/g, '') : '';

  return (
    <Container className="my-5">
      
      <Row>
        <Col>
          <Link to="/genres" className="btn btn-outline-secondary mb-3">
            ← Back to Genres
          </Link>
          <h1 className="display-4">{genre.name}</h1>
          <hr />
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={6}>
          <h3>Genre Information</h3>
          <table className="table table-bordered">
            <tbody>
              <tr>
                <th>Name</th>
                <td>{genre.name}</td>
              </tr>
              
              <tr>
                <th>Popularity</th>
                <td>{genre.total?.toLocaleString() || "N/A"} tagged items</td>
              </tr>
              
              <tr>
                <th>Reach</th>
                <td>{genre.reach?.toLocaleString() || "N/A"} listeners</td>
              </tr>
              
              <tr>
                <th>Description</th>
                <td>
                  {cleanSummary || "No description available"}
                </td>
              </tr>
              
              <tr>
                <th>Genre ID</th>
                <td>
                  <code className="text-muted">{genre.genre_id || "N/A"}</code>
                </td>
              </tr>
            </tbody>
          </table>
        </Col>

        <Col md={6}>
          <div className="mb-3">
            <h5>Listen on Spotify</h5>
            <div className="ratio ratio-1x1">
              <iframe
                src={`https://open.spotify.com/embed/search/${encodeURIComponent(genre.name)}%20top%20tracks`}
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title={`${genre.name} Spotify Playlist`}
                style={{ borderRadius: '12px' }}
              ></iframe>
            </div>
          </div>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h5>Explore on Spotify</h5>
          <a 
            href={`https://open.spotify.com/search/${encodeURIComponent(genre.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success"
          >
            Open in Spotify
          </a>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <h3>Artists in {genre.name}</h3>
          {genre.artists && genre.artists.length > 0 ? (
            <Row>
              {genre.artists.slice(0, 6).map((artist) => (
                <Col md={4} key={artist.artist_id} className="mb-3">
                  <Card>
                    <Card.Img 
                      variant="top" 
                      src={artist.image_url || 'https://via.placeholder.com/300x300'} 
                      alt={artist.Name}
                    />
                    <Card.Body>
                      <Card.Title>{artist.Name}</Card.Title>
                      <Card.Text className="text-muted">
                        Popularity: {artist.Popularity}
                      </Card.Text>
                      <Link 
                        to={`/artists/${artist.artist_id}`}
                        className="btn btn-outline-primary btn-sm"
                      >
                        View Artist
                      </Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <Alert variant="info">
              No artists found for this genre.
            </Alert>
          )}
        </Col>
      </Row>

      <Row className="mt-4">
        <Col>
          <h3>Related Concerts</h3>
          <Alert variant="info">
            Concert data will be available once concert-genre relationships are implemented.
          </Alert>
        </Col>
      </Row>
      
    </Container>
  );
}

export default GenrePage;