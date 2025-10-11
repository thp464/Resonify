import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/genre.css';

function GenreInstance2() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Genre Info */}
      <section className="genre-hero">
        <div className="container text-center">
          <h1 className="genre-name">Cumbia/Electronic Fusion</h1>
          <p className="genre-info">Origin: Colombia/Latin America | Mood: Energetic, Danceable | Instruments: Synthesizers, traditional percussion</p>
          <img 
            src="https://images.squarespace-cdn.com/content/v1/656ea4b04f1c306c756f1726/1756183120497-DUCOLX6T7DE2A1IFIJ88/SORBO.JPG"
            className="img-fluid my-3" 
            alt="Colorful concert with electronic music setup" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
        </div>
      </section>

      {/* Video Introduction */}
      <section className="video-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">What is Cumbia/Electronic Fusion?</h2>
          <div className="ratio ratio-16x9" style={{maxWidth: '800px', margin: '0 auto'}}>
            <iframe 
              src="https://www.youtube.com/embed/BVI2PsFpY1s" 
              title="Introduction to Cumbia Electronic Fusion"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-center mt-3 text-muted">
            An introduction to modern cumbia and electronic fusion music
          </p>
        </div>
      </section>

      {/* Why Underserved */}
      <section className="underserved-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">Why This Genre Needs Support</h2>
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <p className="lead">
                Cumbia/Electronic Fusion represents a vibrant but underrepresented musical movement that 
                bridges traditional Latin American culture with contemporary electronic music. Despite its 
                cultural richness and growing popularity, it faces significant barriers to mainstream recognition:
              </p>
              <ul className="fs-5">
                <li className="mb-3">
                  <strong>Language Barriers:</strong> Most cumbia fusion is performed in Spanish, limiting 
                  its reach in English-dominated music markets despite its universal appeal and danceable rhythms.
                </li>
                <li className="mb-3">
                  <strong>Genre Stereotyping:</strong> Latin music is often pigeonholed into limited categories 
                  (reggaeton, Latin pop) by mainstream platforms, making it difficult for innovative fusion genres 
                  to gain visibility and proper categorization.
                </li>
                <li className="mb-3">
                  <strong>Limited Industry Resources:</strong> Independent Latin American artists often lack 
                  access to major label support, international distribution networks, and marketing budgets 
                  compared to artists from the US and Europe.
                </li>
                <li className="mb-3">
                  <strong>Cultural Authenticity vs. Commercial Pressure:</strong> Artists face pressure to either 
                  "Americanize" their sound for broader appeal or remain niche, making it challenging to maintain 
                  cultural authenticity while reaching new audiences.
                </li>
              </ul>
              <p>
                By discovering and supporting cumbia/electronic fusion artists, you help preserve traditional 
                Latin American musical heritage while encouraging artistic innovation. Artists like Bomba Estéreo 
                are creating a bridge between generations and cultures, bringing traditional cumbia rhythms to 
                global dance floors while maintaining their Colombian roots and supporting local music communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="resources-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Explore a Playlist!</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title">Spotify Playlist</h5>
                  <p className="card-text">Curated collection of cumbia electronic fusion and modern Latin beats</p>
                  <a 
                    href="https://open.spotify.com/search/cumbia%20electronica" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-success"
                  >
                    Listen on Spotify
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artists in Genre */}
      <section className="artists-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center">Artists in this Genre</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/2" className="btn btn-outline-primary">Bomba Estéreo</Link>
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="events-section py-5">
        <div className="container">
          <h2 className="section-title text-center">Concerts Featuring Cumbia/Electronic</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/concert/2" className="btn btn-outline-success">Latinx Music Festival - Austin</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto bg-dark text-white">
        <div className="container">
          <p className="mb-0">
            &copy; 2025 <strong>RESONIFY</strong> | 
            <Link to="/" className="text-decoration-none" style={{color: '#9C27B0'}}>Home</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default GenreInstance2;