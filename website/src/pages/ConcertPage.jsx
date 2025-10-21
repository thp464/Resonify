import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, Alert, Badge } from 'react-bootstrap';
import { fetchConcertById } from '../services/api';

function ConcertPage() {
  const { id } = useParams();
  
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

  // Extract data - handles backend's formatted structure
  const venue = concert._embedded?.venues?.[0];
  const attractions = concert._embedded?.attractions || [];
  const priceRange = concert.priceRanges?.[0];
  const eventImage = concert.images?.[0]?.url;
  const eventDate = concert.dates?.start?.localDate;
  const eventTime = concert.dates?.start?.localTime;
  const genre = concert.classifications?.[0]?.genre?.name;
  const status = concert.dates?.status?.code;

  return (
    <Container className="my-5">
      
      <Row>
        <Col>
          <Link to="/concerts" className="btn btn-outline-secondary mb-3">
            ← Back to Concerts
          </Link>
          <h1 className="display-4">{concert.name}</h1>
          {genre && <Badge bg="primary" className="mb-3">{genre}</Badge>}
          <hr />
        </Col>
      </Row>

      {/* CONCERT DETAILS - 7 ATTRIBUTES */}
      <Row className="mb-4">
        <Col md={6}>
          <h3>Event Information</h3>
          <table className="table table-bordered">
            <tbody>
              {/* ATTRIBUTE 1: Event Name */}
              <tr>
                <th>Event Name</th>
                <td>{concert.name}</td>
              </tr>
              
              {/* ATTRIBUTE 2: Date */}
              <tr>
                <th>Date</th>
                <td>
                  {eventDate ? new Date(eventDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : "TBA"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 3: Time */}
              <tr>
                <th>Time</th>
                <td>
                  {eventTime ? new Date(`2000-01-01T${eventTime}`).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  }) : "TBA"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 4: Venue */}
              <tr>
                <th>Venue</th>
                <td>
                  {venue?.name || "N/A"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 5: Location */}
              <tr>
                <th>Location</th>
                <td>
                  {venue ? (
                    <>
                      {venue.city?.name}, {venue.state?.stateCode}
                      {venue.country?.countryCode && (
                        <>
                          <br />
                          <small className="text-muted">{venue.country.countryCode}</small>
                        </>
                      )}
                    </>
                  ) : "N/A"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 6: Ticket Price Range */}
              <tr>
                <th>Ticket Price</th>
                <td>
                  {priceRange ? (
                    <span className="text-success fw-bold">
                      ${priceRange.min} - ${priceRange.max} {priceRange.currency}
                    </span>
                  ) : "Check Ticketmaster"}
                </td>
              </tr>
              
              {/* ATTRIBUTE 7: Status */}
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
            </tbody>
          </table>
        </Col>

        {/* MEDIA TYPE 1: Event Poster Image */}
        <Col md={6}>
          <div className="mb-3">
            <h5>Event Poster</h5>
            <img 
              src={eventImage || `https://via.placeholder.com/400x400?text=${encodeURIComponent(concert.name)}`}
              alt={concert.name}
              className="img-fluid rounded shadow"
            />
          </div>
        </Col>
      </Row>

      {/* MEDIA TYPE 2: External Link to Ticketmaster */}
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

      {/* MEDIA TYPE 3: Google Maps Embed - WITH FALLBACK */}
      {venue?.location?.latitude && venue?.location?.longitude ? (
        <Row className="mb-4">
          <Col>
            <h5>Venue Location</h5>
            <div className="ratio ratio-16x9">
              <iframe
                src={`https://www.google.com/maps?q=${venue.location.latitude},${venue.location.longitude}&output=embed`}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Venue Location"
              ></iframe>
            </div>
            <p className="mt-2 text-muted">
              {venue.address?.line1 && `${venue.address.line1}, `}
              {venue.city?.name}, {venue.state?.stateCode}
            </p>
          </Col>
        </Row>
      ) : venue?.city?.name && venue?.state?.stateCode ? (
        // Fallback: Use venue name + city if no lat/long available
        <Row className="mb-4">
          <Col>
            <h5>Venue Location</h5>
            <div className="ratio ratio-16x9">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  (venue.name || '') + ' ' + venue.city.name + ' ' + venue.state.stateCode
                )}&output=embed`}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Venue Location"
              ></iframe>
            </div>
            <p className="mt-2 text-muted">
              {venue.name && `${venue.name}, `}
              {venue.city.name}, {venue.state.stateCode}
            </p>
          </Col>
        </Row>
      ) : null}

      {/* LINK TO OTHER MODEL: Performing Artists */}
      <Row className="mt-5">
        <Col>
          <h3>Performing Artists</h3>
          {attractions.length > 0 ? (
            <div className="d-flex flex-wrap gap-2">
              {attractions.map((artist) => (
                <Link 
                  key={artist.id}
                  to={`/artists/${artist.id}`}
                  className="btn btn-outline-primary"
                >
                  {artist.name}
                </Link>
              ))}
            </div>
          ) : (
            <Alert variant="info">
              Artist information will be available after implementing concert-artist relationships.
            </Alert>
          )}
        </Col>
      </Row>

      {/* LINK TO OTHER MODEL: Genre */}
      <Row className="mt-4">
        <Col>
          <h3>Genre</h3>
          {genre ? (
            <Link to={`/genres/${encodeURIComponent(genre)}`} className="btn btn-outline-secondary">
              View {genre} Genre
            </Link>
          ) : (
            <Alert variant="info">No genre information available.</Alert>
          )}
        </Col>
      </Row>

      {/* ADDITIONAL INFO - Only show if data exists */}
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