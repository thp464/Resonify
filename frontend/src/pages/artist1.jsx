import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/artist.css';

function ArtistInstance1() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Artist Info */}
      <section className="artist-hero">
        <div className="container">
          <div className="text-center">
            <h1 className="artist-name">Tanya Tagaq</h1>
            <p className="artist-info">Genre: Inuit Throat Singing | Popularity: ~500K monthly listeners | Language: Inuktitut/English</p>
            <div className="artist-image-container">
              <img 
               src="https://images.squarespace-cdn.com/content/v1/60ebe37a3e078c7aac3e85bf/1632953842682-4L9F8HUX889DQFIB6P05/Tanya+Hi-Res_web.jpg" 
                className="artist-image img-fluid" 
                 alt="Tanya Tagaq Artist Photo"
                 onError={(e) => {e.target.src='https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400'}}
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
                <h5>Sample Track - Uja</h5>
                <p className="text-white">Traditional Inuit throat singing combined with experimental soundscapes</p>
                <audio controls>
                  <source src="sample-audio.mp3" type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
                <p className="mt-2 small text-white-50">Spotify: search "Tanya Tagaq Uja"</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="media-card">
                <h5>Performance Video</h5>
                <div className="youtube-container">
                  <iframe 
                    src="https://www.youtube.com/embed/qnGM0BlA95I" 
                    title="Tanya Tagaq Performance" 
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
                <h5>Indigenous Music Festival</h5>
                <p className="mb-2"><strong>📍 Toronto, ON</strong></p>
                <p className="mb-3"><strong>May 15, 2026</strong></p>
                <Link to="/concert/1" className="btn btn-primary">View Event</Link>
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
            <Link to="/genre/1" className="btn btn-outline-secondary">Inuit Throat Singing</Link>
            <Link to="/genre/3" className="btn btn-outline-secondary">Experimental</Link>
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

export default ArtistInstance1;