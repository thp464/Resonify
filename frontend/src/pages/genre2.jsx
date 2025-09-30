import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/genre.css';

function GenreInstance2() {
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
              <li className="nav-item"><a className="nav-link px-4" href="/genres">Genres</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/artists">Artists</a></li>
              <li className="nav-item"><a className="nav-link px-4" href="/concerts">Concerts</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Genre Info */}
      <section className="genre-hero">
        <div className="container text-center">
          <h1 className="genre-name">Cumbia/Electronic Fusion</h1>
          <p className="genre-info">Origin: Colombia/Latin America | Mood: Energetic, Danceable | Instruments: Synthesizers, traditional percussion</p>
          <img 
            src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800"
            className="img-fluid my-3" 
            alt="Colorful concert with electronic music setup" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
          <p className="mt-3">
            A modern fusion genre blending traditional Colombian cumbia rhythms with electronic 
            production, synthesizers, and global pop influences. This genre celebrates Latin American 
            cultural roots while pushing musical boundaries.
          </p>
        </div>
      </section>

      {/* Artists in Genre */}
      <section className="artists-section">
        <div className="container">
          <h2 className="section-title text-center">Artists in this Genre</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/2" className="btn btn-outline-primary">Bomba Estéreo</Link>
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title text-center">Concerts Featuring Cumbia/Electronic</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/concert/2" className="btn btn-outline-success">Latinx Music Festival - Austin</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto">
        <div className="container">
          <p className="mb-0">
            &copy; 2025 <strong>RESONIFY</strong> | 
            <a href="/" className="text-decoration-none" style={{color: '#9C27B0'}}>Home</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default GenreInstance2;