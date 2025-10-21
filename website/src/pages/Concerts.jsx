import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllConcerts } from '../services/api';
import Filters from '../components/filters.jsx';
import FilterOverlay from '../components/filter_overlay.jsx';
import SearchBar from "../components/search_bar.jsx";
import '../styles/model.css';

function Concerts() {
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ========================================
  // Pagination state (Phase II requirement)
  // ========================================
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalConcerts, setTotalConcerts] = useState(0);
  const ITEMS_PER_PAGE = 9; // At least 9 per rubric

  // ========================================
  // Filter overlay state
  // ========================================
  const [showFilter, setShowFilter] = useState(false);

  // ========================================
  // Fetch concerts with pagination
  // ========================================
  useEffect(() => {
    async function loadConcerts() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchAllConcerts(currentPage, ITEMS_PER_PAGE);
        
        if (data && data.concerts && data.concerts.length > 0) {
          setConcerts(data.concerts);
          setTotalPages(data.total_pages);
          setTotalConcerts(data.total_items);
        } else {
          setError("No concerts found");
        }
      } catch (err) {
        setError("Failed to load concerts");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadConcerts();
  }, [currentPage]);

  // ========================================
  // Pagination handlers
  // ========================================
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(1, prev - 1));
  const goToNextPage = () => setCurrentPage(prev => Math.min(totalPages, prev + 1));
  const goToLastPage = () => setCurrentPage(totalPages);

  // ========================================
  // Loading state
  // ========================================
  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border text-danger" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading concerts from database...</p>
      </div>
    );
  }

  // ========================================
  // Error state
  // ========================================
  if (error) {
    return (
      <div className="container mt-5 pt-5">
        <div className="alert alert-danger" role="alert">
          {error}
          <br />
          <strong>Make sure:</strong>
          <ul>
            <li>Backend is running: <code>python app.py</code></li>
            <li>Database has concert data: <code>python website/src/data/concertSQL.py</code></li>
          </ul>
        </div>
      </div>
    );
  }


  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4 mt-5">Concerts</h1>
      
      {/* ========================================
          PHASE II REQUIREMENT: Show total instances and pages
          ======================================== */}
      <p className="text-center text-muted mb-5">
        Showing {concerts.length} of {totalConcerts} upcoming events
        <br />
        <small>Page {currentPage} of {totalPages}</small>
      </p>


      <SearchBar />
      <Filters onOpen={() => setShowFilter(true)} />
      <FilterOverlay show={showFilter} onClose={() => setShowFilter(false)} />

      {/* ========================================
          CONCERT GRID (at least 9 instances visible)
          ======================================== */}


      <div className="row g-4">
        {concerts.map(concert => (
          <div key={concert.event_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title text-danger">{concert.name}</h5>
                <hr />
                
                {/* ========================================
                    5+ ATTRIBUTES (Phase II requirement)
                    ======================================== */}
                <p className="mb-2">
                  <strong>Location:</strong> {concert.city}, {concert.state}
                </p>
                <p className="mb-2">
                  <strong>Date:</strong> {concert.date ? new Date(concert.date).toLocaleDateString() : 'TBA'}
                </p>
                <p className="mb-2">
                  <strong>Venue:</strong> {concert.venue_name || 'TBA'}
                </p>
                <p className="mb-2">
                  <strong>Genre:</strong>{' '}
                  <Link to={`/genres/${concert.genre}`} className="text-decoration-none">
                    {concert.genre || 'N/A'}
                  </Link>
                </p>
                <p className="mb-3">
                  <strong>Price:</strong>{' '}
                  {concert.min_price && concert.max_price ? (
                    <span className="text-success fw-bold">
                      ${concert.min_price} - ${concert.max_price}
                    </span>
                  ) : (
                    <span className="text-muted">TBA</span>
                  )}
                </p>
                
                {/* ========================================
                    FIXED: Changed from /concert/:id to /concerts/:id
                    Must match route in app.jsx: /concerts/:id
                    ======================================== */}
                <Link to={`/concerts/${concert.event_id}`} className="btn btn-danger w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================
          PAGINATION CONTROLS (Phase II requirement)
          ======================================== */}
      <div className="d-flex justify-content-center mt-5 mb-5">
        <nav aria-label="Concert pagination">
          <ul className="pagination">
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToFirstPage}
                disabled={currentPage === 1}
              >
                First
              </button>
            </li>
            
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
              >
                Previous
              </button>
            </li>
            
            <li className="page-item active">
              <span className="page-link">
                Page {currentPage} of {totalPages}
              </span>
            </li>
            
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </li>
            
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToLastPage}
                disabled={currentPage === totalPages}
              >
                Last
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Concerts;