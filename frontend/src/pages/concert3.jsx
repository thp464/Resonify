import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/concert.css';

function ConcertInstance3() {
  return (
    <div className="d-flex flex-column min-vh-100">

      {/* Event Info */}
      <section className="event-hero">
        <div className="container text-center">
          <h1 className="event-name">Intimate Sessions</h1>
          <p className="event-info">📍 Melbourne, Australia | 🗓 January 22, 2026 | 🎟 Capacity: 300 |  🎟 Tickets starting at $45</p>
          <img 
            src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800"
            className="img-fluid my-3" 
            alt="Small intimate venue with warm lighting" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
          <a href="https://www.eventbrite.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Buy Tickets</a>
          <p className="mt-3">
            An intimate acoustic showcase featuring solo loop pedal artists in a small venue setting, 
            highlighting the artistry of one-person performances.
          </p>
        </div>
      </section>

      {/* Performing Artists */}
      <section className="artists-section">
        <div className="container">
          <h2 className="section-title text-center">Performing Artists</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/3" className="btn btn-outline-primary">Tash Sultana</Link>
          </div>
        </div>
      </section>

      {/* Genres at Event */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Genres Featured</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/genre/3" className="btn btn-outline-secondary">Loop Pedal/Indie</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto">
        <div className="container">
          <p className="mb-0">
            &copy; 2025 <strong>RESONIFY</strong> | 
            <a href="/" className="text-decoration-none" style={{color: '#F44336'}}>Home</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default ConcertInstance3;