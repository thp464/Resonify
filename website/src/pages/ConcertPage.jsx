import { useParams, Link } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';


// Placeholder concert instance page
// fill this in after Ticketmaster integration


function ConcertPage() {
  const { id } = useParams();

  return (
    <Container className="my-5">
      <Link to="/concerts" className="btn btn-outline-secondary mb-3">
        ← Back to Concerts
      </Link>
      
      <h1>Concert #{id}</h1>
      
      <Alert variant="warning">
        <strong>Coming Soon!</strong><br />
        Concert instance pages will be built after Ticketmaster API integration is complete.
        <br /><br />
        <strong>What this page will show:</strong>
        <ul>
          <li>Event name</li>
          <li>Venue name & address</li>
          <li>Date & time</li>
          <li>Ticket price</li>
          <li>Google Maps embed (venue location)</li>
          <li>Event poster image</li>
          <li>Links to performing artists</li>
        </ul>
      </Alert>
    </Container>
  );
}

export default ConcertPage;


// after ticketmaster integration:
// Copy the structure from ArtistPage.jsx
// Display 5+ attributes: name, venue, date, price, location
// Add 2+ media: Google Maps embed, event poster
// Link to: performing artists, related genres
