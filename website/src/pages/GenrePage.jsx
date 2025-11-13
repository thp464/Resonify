import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Card } from 'react-bootstrap';
import { fetchGenreById } from '../services/api';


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
     const data = await fetchGenreById(id);
      if (data) {
        setGenre(data);
      } else {
        setError("Genre not found");
      }
    } catch (err) {
      console.error("Error loading genre:", err);
      setError("Failed to load genre data");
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
    {/* <tr>
      <th>Name</th>
      <td>{genre.Name}</td>
    </tr> */}

    <tr>
      <th>Mood</th>
      <td>{genre.Mood || "N/A"}</td>
    </tr>

    <tr>
      <th>Instrumentation</th>
      <td>{genre.Instrumentation || "N/A"}</td>
    </tr>

    <tr>
      <th>Subtag</th>
      <td>{genre.Subtag || "N/A"}</td>
    </tr>

    <tr>
      <th>Origin</th>
      <td>{genre.Origin || "N/A"}</td>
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
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <h5>Explore on Spotify</h5>
          <a 
            href={`https://open.spotify.com/search/${encodeURIComponent(genre.Name)}`}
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
          <h3>Artists in {genre.Name}</h3>
          {genre.artists && genre.artists.length > 0 ? (
            <Row>
              {genre.artists.slice(0, 6).map((artist) => (
                console.log(artist),
                <Col md={4} key={artist.artist_id} className="mb-3">
                  <Card>
                    <Card.Img 
                      variant="top" 
                      src={artist.artist_image || 'https://via.placeholder.com/300x300'} 
                      alt={artist.artist_name}
                    />
                    <Card.Body>
                      <Card.Title>{artist.artist_name}</Card.Title>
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

    {genre.concerts && genre.concerts.length > 0 ? (
      <Row>
        {genre.concerts.map((concert) => (
          <Col md={4} key={concert.event_id} className="mb-3">
            <Card>
              <Card.Img
                variant="top"
                src={concert.event_image || 'https://via.placeholder.com/300x300'}
                alt={concert.Event_name}
              />
              <Card.Body>
                <Card.Title>{concert.Event_name}</Card.Title>
                <Card.Text className="text-muted">
                  {concert.City}, {concert.State}
                </Card.Text>
                <Card.Text>
                  Date: {concert.Date || 'TBA'}
                </Card.Text>
                <Link
                  to={`/concerts/${concert.event_id}`}
                  className="btn btn-outline-primary btn-sm"
                >
                  View Concert
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    ) : (
      <Alert variant="info">
        No concerts found for this genre.
      </Alert>
    )}
  </Col>
</Row>

      
    </Container>
  );
}

export default GenrePage;