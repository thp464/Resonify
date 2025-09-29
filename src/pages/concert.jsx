import React from 'react';
import "../styles/concert.css";
import { Link } from 'react-router-dom';

function Concert() {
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
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link px-4" href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/about">About Us</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/models">Models</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Event Info */}
      <section className="event-hero">
        <div className="container text-center">
          <h1 className="event-name">Rock @ Austin</h1>
          <p className="event-info">📍 Austin, TX | 🗓 Oct 19, 2095 | 🎟 Capacity: 20,000</p>
          <img 
       src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
       className="img-fluid my-3" 
       alt="Rock Concert Stage with Guitars and Drums" 
       style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
         />
          <a href="#" className="btn btn-primary">Buy Tickets</a>
        </div>
      </section>

      {/* Performing Artists */}
      <section className="artists-section">
        <div className="container">
          <h2 className="section-title text-center">Performing Artists</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <a href="/artist" className="btn btn-outline-primary">John Doe</a>
            <a href="/artist" className="btn btn-outline-primary">Rock Legend</a>
            <a href="/artist" className="btn btn-outline-primary">Guitar Hero</a>
            <a href="/artist" className="btn btn-outline-primary">Electric Soul</a>
          </div>
        </div>
      </section>

      {/* Genres at Event */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Genres Featured</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <a href="/genre" className="btn btn-outline-secondary">Rock</a>
            <a href="/genre" className="btn btn-outline-secondary">Alternative</a>
            <a href="/genre" className="btn btn-outline-secondary">Indie</a>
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

export default Concert;