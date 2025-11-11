import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Badge } from 'react-bootstrap';
import { fetchConcertById } from '../services/api';

function ConcertPage() {
  const { id } = useParams();
  console.log("DEBUG ConcertPage - ID from URL:", id, "Type:", typeof id);  // ADD THIS
  const [concert, setConcert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadConcert() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchConcertById(id);
        if (data) {
          setConcert(data);
        } else {
          setError("Concert not found");
        }
      } catch (err) {
        setError(err.message || "Failed to load concert data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadConcert();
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

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
        <Link to="/concerts" className="btn btn-primary">Back to Concerts</Link>
      </Container>
    );
  }

  if (!concert) return null;

  // Extract Ticketmaster-style fallback data (if any)
  const venue = concert._embedded?.venues?.[0];
  const priceRange = concert.priceRanges?.[0];
  const eventTime = concert.dates?.start?.localTime;
  const status = concert.dates?.status?.code;

  return (
    <Container className="my-5">
      
      <Row>
        <Col>
          <Link to="/concerts" className="btn btn-outline-secondary mb-3">
            ← Back to Concerts
          </Link>
          <h1 className="display-4">{concert.Event_name}</h1>
          {concert.genre_name && (
            <Badge bg="primary" className="mb-3">{concert.genre_name}</Badge>
          )}
          <hr />
        </Col>
      </Row>

      {/* CONCERT DETAILS */}
      <Row className="mb-4">
        <Col md={6}>
          <h3>Event Information</h3>
          <table className="table table-bordered">
            <tbody>
              <tr>
                <th>Event Name</th>
                <td>{concert.Event_name}</td>
              </tr>
              <tr>
                <th>Date</th>
                <td>{concert.Date || "TBA"}</td>
              </tr>
              <tr>
                <th>Time</th>
                <td>
                  {eventTime
                    ? new Date(`2000-01-01T${eventTime}`).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })
                    : "TBA"}
                </td>
              </tr>
              <tr>
                <th>Venue</th>
                <td>{concert.Venue_name || "N/A"}</td>
              </tr>
              <tr>
                <th>Location</th>
                <td>
                  {concert.City}
                  {concert.State ? `, ${concert.State}` : ''}
                  {concert.Country
                    ? `, ${concert.Country === 'United States Of America' ? 'USA' : concert.Country}`
                    : ''}
                </td>
              </tr>
              <tr>
                <th>Ticket Price</th>
                <td>
                  {priceRange ? (
                    <span className="text-success fw-bold">
                      ${priceRange.min} - ${priceRange.max} {priceRange.currency}
                    </span>
                  ) : (
                    "Check Ticketmaster"
                  )}
                </td>
              </tr>
              <tr>
                <th>Status</th>
                <td>
                  {status === "onsale" ? (
                    <Badge bg="success">On Sale</Badge>
                  ) : status === "offsale" ? (
                    <Badge bg="danger">Off Sale</Badge>
                  ) : status ? (
                    <Badge bg="secondary">{status}</Badge>
                  ) : (
                    <Badge bg="info">Available</Badge>
                  )}
                </td>
              </tr>
              <tr>
                <th>Genre</th>
                <td>{concert.genre_name || "N/A"}</td>
              </tr>
            </tbody>
          </table>
        </Col>

        {/* EVENT POSTER */}
        <Col md={6}>
          <div className="mb-3">
            <h5>Event Poster</h5>
            <img 
              src={
                concert.event_image || 
                `https://via.placeholder.com/400x400?text=${encodeURIComponent(concert.Event_name)}`
              }
              alt={concert.Event_name}
              className="img-fluid rounded shadow"
            />
          </div>
        </Col>
      </Row>

      {/* BUY TICKETS */}
      <Row className="mb-4">
        <Col>
          <h5>Buy Tickets</h5>
          <a 
            href={concert.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            Buy on Ticketmaster
          </a>
        </Col>
      </Row>

      {/* ARTIST LINK */}
      <Row className="mt-5">
        <Col>
          <h3>Performing Artist</h3>
          <div className="d-flex flex-wrap gap-2">
            <Link 
              to={`/artists/${concert.artist_id}`}
              className="btn btn-outline-primary"
            >
              {concert.artist_name || "View Performing Artist"}
            </Link>
          </div>
        </Col>
      </Row>

      {/* GENRE LINK */}
      <Row className="mt-4">
        <Col>
          <h3>Genre</h3>
          <Link 
            to={`/genres/${concert.genre_id}`} 
            className="btn btn-outline-secondary"
          >
            {concert.genre_name}
          </Link>
        </Col>
      </Row>

      {/* EXTRA INFO */}
      {(concert.info || concert.pleaseNote) && (
        <Row className="mt-4">
          <Col>
            <h3>Additional Information</h3>
            {concert.info && (
              <Alert variant="light">
                <strong>Note:</strong> {concert.info}
              </Alert>
            )}
            {concert.pleaseNote && (
              <Alert variant="warning">
                <strong>Important:</strong> {concert.pleaseNote}
              </Alert>
            )}
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default ConcertPage;
