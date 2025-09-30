import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/concert.css';

function ConcertInstance2() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">RESONIFY</a>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link px-4" href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/about">About Us</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/concerts">Concerts</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/artists">Artists</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/genres">Genres</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Event Info */}
      <section className="event-hero">
        <div className="container text-center">
          <h1 className="event-name">Latinx Music Festival</h1>
          <p className="event-info">📍 Austin, TX | 🗓 December 10, 2025 | 🎟 Capacity: 2,500</p>
          <img 
            src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800"
            className="img-fluid my-3" 
            alt="Outdoor festival with colorful stage lights" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
          <a href="https://www.eventbrite.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Buy Tickets</a>
          <p className="mt-3">
            A vibrant celebration of Latin American music showcasing contemporary artists who blend 
            traditional rhythms with modern production.
          </p>
        </div>
      </section>

      {/* Performing Artists */}
      <section className="artists-section">
        <div className="container">
          <h2 className="section-title text-center">Performing Artists</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/2" className="btn btn-outline-primary">Bomba Estéreo</Link>
          </div>
        </div>
      </section>

      {/* Genres at Event */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Genres Featured</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/genre/2" className="btn btn-outline-secondary">Cumbia/Electronic Fusion</Link>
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

export default ConcertInstance2;