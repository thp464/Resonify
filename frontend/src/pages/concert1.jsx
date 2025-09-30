import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/concert.css';

function ConcertInstance1() {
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
          <h1 className="event-name">Indigenous Voices Festival</h1>
          <p className="event-info">📍 Toronto, ON | 🗓 November 15, 2025 | 🎟 Capacity: 500</p>
          <img 
            src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800"
            className="img-fluid my-3" 
            alt="Outdoor music festival stage at sunset" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
          <a href="https://www.ticketmaster.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Buy Tickets</a>
          <p className="mt-3">
            A celebration of Indigenous music and culture featuring traditional and contemporary 
            performances by Indigenous artists from across Canada.
          </p>
        </div>
      </section>

      {/* Performing Artists */}
      <section className="artists-section">
        <div className="container">
          <h2 className="section-title text-center">Performing Artists</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/1" className="btn btn-outline-primary">Tanya Tagaq</Link>
          </div>
        </div>
      </section>

      {/* Genres at Event */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Genres Featured</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/genre/1" className="btn btn-outline-secondary">Inuit Throat Singing</Link>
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

export default ConcertInstance1;