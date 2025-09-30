import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/model.css';

function Artists() {
  const artists = [
    {
      id: 1,
      name: 'Tanya Tagaq',
      genre: 'Inuit Throat Singing',
      popularity: 45000,
      language: 'Inuktitut/English',
      hasUpcomingEvents: true
    },
    {
      id: 2,
      name: 'Bomba Estéreo',
      genre: 'Cumbia/Electronic',
      popularity: 850000,
      language: 'Spanish',
      hasUpcomingEvents: true
    },
    {
      id: 3,
      name: 'Tash Sultana',
      genre: 'Loop Pedal/Indie',
      popularity: 1200000,
      language: 'English',
      hasUpcomingEvents: true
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
            <a className="nav-link active" href="/artists">Artists</a>
            <a className="nav-link" href="/concerts">Concerts</a>
            <a className="nav-link" href="/genres">Genres</a>
          </div>
        </div>
      </nav>

      <h1 className="text-center mb-4 mt-5">Artists</h1>
      <p className="text-center text-muted mb-5">
        Total: {artists.length} underserved artists
      </p>

      <div className="row g-4">
        {artists.map(artist => (
          <div key={artist.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-primary">{artist.name}</h5>
                <hr />
                <p className="mb-2">
                  <strong>Genre:</strong>{' '}
                  <Link to={`/genre/${artist.id}`} className="text-decoration-none">
                    {artist.genre}
                  </Link>
                </p>
                <p className="mb-2">
                  <strong>Popularity:</strong> {artist.popularity.toLocaleString()} monthly listeners
                </p>
                <p className="mb-2">
                  <strong>Language:</strong> {artist.language}
                </p>
                <p className="mb-3">
                  <strong>Upcoming Events:</strong>{' '}
                  <span className={artist.hasUpcomingEvents ? 'text-success' : 'text-muted'}>
                    {artist.hasUpcomingEvents ? 'Yes' : 'No'}
                  </span>
                </p>
                <Link to={`/artist/${artist.id}`} className="btn btn-primary w-100">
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

export default Artists;