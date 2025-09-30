import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/model.css';

function Concerts() {
  const concerts = [
    {
      id: 1,
      name: 'Indigenous Voices Festival',
      location: 'Toronto, ON',
      date: 'November 15, 2025',
      capacity: 500,
      ticketAvailable: true
    },
    {
      id: 2,
      name: 'Latinx Music Festival',
      location: 'Austin, TX',
      date: 'December 10, 2025',
      capacity: 2500,
      ticketAvailable: true
    },
    {
      id: 3,
      name: 'Intimate Sessions',
      location: 'Melbourne, Australia',
      date: 'January 22, 2026',
      capacity: 300,
      ticketAvailable: true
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
            <a className="nav-link active" href="/concerts">Concerts</a>
            <a className="nav-link" href="/genres">Genres</a>
          </div>
        </div>
      </nav>

      <h1 className="text-center mb-4 mt-5">Concerts</h1>
      <p className="text-center text-muted mb-5">
        Total: {concerts.length} upcoming events
      </p>

      <div className="row g-4">
        {concerts.map(concert => (
          <div key={concert.id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-danger">{concert.name}</h5>
                <hr />
                <p className="mb-2">
                  <strong>Location:</strong> {concert.location}
                </p>
                <p className="mb-2">
                  <strong>Date:</strong> {concert.date}
                </p>
                <p className="mb-2">
                  <strong>Capacity:</strong> {concert.capacity.toLocaleString()} attendees
                </p>
                <p className="mb-3">
                  <strong>Tickets:</strong>{' '}
                  <span className={concert.ticketAvailable ? 'text-success' : 'text-danger'}>
                    {concert.ticketAvailable ? 'Available' : 'Sold Out'}
                  </span>
                </p>
                <Link to={`/concert/${concert.id}`} className="btn btn-danger w-100">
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

export default Concerts;