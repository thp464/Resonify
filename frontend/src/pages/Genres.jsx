import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/model.css';

function Genres() {
  const genres = [
    {
      id: 1,
      name: 'Inuit Throat Singing',
      origin: 'Arctic regions',
      mood: 'Traditional, Rhythmic',
      instrumentation: 'Vocal',
      subtag: 'Indigenous'
    },
    {
      id: 2,
      name: 'Cumbia/Electronic Fusion',
      origin: 'Colombia/Latin America',
      mood: 'Energetic, Danceable',
      instrumentation: 'Synthesizers, traditional percussion',
      subtag: 'Latin Electronic'
    },
    {
      id: 3,
      name: 'Loop Pedal/Indie',
      origin: '2010s Global',
      mood: 'Layered, Experimental',
      instrumentation: 'Guitar, vocals, multiple instruments',
      subtag: 'Solo Performance'
    }
  ];

  return (
    <div className="container mt-5 pt-5">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">RESONIFY</a>
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="/">Home</a>
            <a className="nav-link" href="/about">About</a>
            <a className="nav-link" href="/artists">Artists</a>
            <a className="nav-link" href="/concerts">Concerts</a>
            <a className="nav-link active" href="/genres">Genres</a>
          </div>
        </div>
      </nav>

      <h1 className="text-center mb-4 mt-5">Genres</h1>
      <p className="text-center text-muted mb-5">
        Total: {genres.length} music genres
      </p>

      <div className="row g-4">
        {genres.map(genre => (
          <div key={genre.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-purple">{genre.name}</h5>
                <hr />
                <p className="mb-2">
                  <strong>Origin:</strong> {genre.origin}
                </p>
                <p className="mb-2">
                  <strong>Mood:</strong> {genre.mood}
                </p>
                <p className="mb-2">
                  <strong>Instrumentation:</strong> {genre.instrumentation}
                </p>
                <p className="mb-3">
                  <strong>Sub-tag:</strong> {genre.subtag}
                </p>
                <Link to={`/genre/${genre.id}`} className="btn btn-secondary w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Genres;