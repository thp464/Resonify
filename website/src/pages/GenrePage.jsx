import { useParams, Link } from 'react-router-dom';
import { Container, Alert } from 'react-bootstrap';

//  GENRE INSTANCE PAGE
//  fill this in after genre data structuring

function GenrePage() {
  const { id } = useParams();

  return (
    <Container className="my-5">
      <Link to="/genres" className="btn btn-outline-secondary mb-3">
        ← Back to Genres
      </Link>
      
      <h1>Genre: {id}</h1>
      
      <Alert variant="warning">
        <strong>Coming Soon!</strong><br />
        Genre instance pages will be built after genre data is properly structured.
        <br /><br />
        <strong>What this page will show:</strong>
        <ul>
          <li>Genre name & description</li>
          <li>Origin/history of genre</li>
          <li>Top artists in this genre</li>
          <li>Popular subgenres</li>
          <li>Related concerts featuring this genre</li>
          <li>Spotify playlist embed</li>
        </ul>
      </Alert>
    </Container>
  );
}

export default GenrePage;

// After genre genre integraiton:
// Copy the structure from ArtistPage.jsx
// Display 5+ attributes: name, description, origin, popularity
// Add 2+ media: Spotify playlist embed, genre image
// Link to: artists in genre, concerts featuring genre
