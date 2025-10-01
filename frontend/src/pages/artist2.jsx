import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/artist.css';

function ArtistInstance2() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Artist Info */}
      <section className="artist-hero">
        <div className="container">
          <div className="text-center">
            <h1 className="artist-name">Bomba Estéreo</h1>
            <p className="artist-info">Genre: Colombian Cumbia / Electronic | Popularity: ~1.2M monthly listeners | Language: Spanish</p>
            <div className="artist-image-container">
              <img 
                src="https://apeconcerts.com/wp-content/uploads/2025/03/1024_Foto_-David-Giraldo.jpg" 
                className="artist-image img-fluid" 
                alt="Bomba Estéreo Artist Photo"
                onError={(e) => {e.target.src='https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400'}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="media-section">
        <div className="container">
          <h2 className="section-title text-center">Media</h2>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="media-card">
                <h5>Sample Track "Soy Yo" by Bomba Estéreo</h5>
                <p className="text-white">Afro-Colombian cumbia rhythms blended with modern electronic production</p>
                <div style={{maxWidth: '100%', margin: '0 auto'}}>
                  <iframe 
  data-testid="embed-iframe" 
  style={{borderRadius: '12px'}} 
  src="https://open.spotify.com/embed/track/4Egb5xP6cniUx0kgZd5zLB?utm_source=generator" 
  width="100%" 
  height="352" 
  frameBorder="0" 
  allowFullScreen="" 
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
  loading="lazy"
></iframe>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="media-card">
                <h5>Music Video - Soy Yo</h5>
                <div className="youtube-container">
                  <iframe 
                    src="https://www.youtube.com/embed/bxWxXncl53U" 
                    title="Bomba Estéreo - Soy Yo" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title text-center">Upcoming Concerts</h2>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="event-card">
                <h5>Latin Alternative Music Festival</h5>
                <p className="mb-2"><strong>📍 Miami, FL</strong></p>
                <p className="mb-3"><strong>July 22, 2026</strong></p>
                <Link to="/concert/2" className="btn btn-primary">View Event</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Genres Section */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Related Genres</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/genre/2" className="btn btn-outline-secondary">Colombian Cumbia</Link>
            <Link to="/genre/3" className="btn btn-outline-secondary">Tropical Electronic</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto">
        <div className="container">
          <p className="mb-0">&copy; 2025 <strong>RESONIFY</strong> | <Link to="/" className="text-decoration-none" style={{color: '#4CAF50'}}>Home</Link></p>
        </div>
      </footer>
    </div>
  );
}

export default ArtistInstance2;