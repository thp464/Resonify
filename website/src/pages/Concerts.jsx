import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllConcerts } from '../services/api';
import Filters from '../components/filters.jsx';
import ConcertFilter from '../components/concert_filter.jsx'
import SearchBar from "../components/search_bar.jsx";
import { setSortOptionAPI, setIsFiltered } from '../services/filterAPI';
import '../styles/model.css';
import { useLocation } from "react-router-dom";
import { highlightText } from "../utils/highlight";
import { clearFilterOptionAPI } from "../services/filterAPI";





function Concerts() {
  const location = useLocation();
  const [concerts, setConcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ========================================
  // Pagination state
  // ========================================
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalConcerts, setTotalConcerts] = useState(0);
  const ITEMS_PER_PAGE = 9; // At least 9 per rubric

  // ========================================
  // Filter
  // ========================================
  const [showFilter, setShowFilter] = useState(false);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  // ========================================
  // Search Bar
  // ========================================
  const [searchQuery, setsearchQuery] = useState("");

  // ========================================
// AUTO-RESET FILTERS WHEN LEAVING PAGE
// ========================================
useEffect(() => {
  return () => {
    clearFilterOptionAPI();
    setIsFiltered(false);
    setSortOptionAPI("");
  };
}, []);

  // Reset states when URL changes
  useEffect(() => {
    setIsFiltered(false);
    setSortOptionAPI(""); 
    setCurrentPage(1);
    setsearchQuery(""); 
  }, [location.pathname]); 


  // ========================================
  // Fetch concerts with pagination
  // ========================================
  useEffect(() => {
    async function loadConcerts() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchAllConcerts(currentPage, ITEMS_PER_PAGE, searchQuery);
        
        if (data && data.concerts) {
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
  }, [currentPage, isFilterApplied, searchQuery]);

  // ========================================
  // Pagination handlers
  // ========================================
  const goToFirstPage = () => setCurrentPage(1);
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(1, prev - 1));
  const fetchPage = (pageNum) => {
  setCurrentPage(pageNum);
 };
  const goToNextPage = () => setCurrentPage(prev => Math.min(totalPages, prev + 1));
  const goToLastPage = () => setCurrentPage(totalPages);

  // ========================================
  // Filters handlers
  // ========================================
  const handleApplyFilter = (isApplyFilter) => {
    setIsFilterApplied(!isFilterApplied);
  };

  // ========================================
  // Search handlers
  // ========================================
  const querySubmitted = (query) => {
    setsearchQuery(query);
  }

  // ========================================
  // Loading state
  // ========================================
  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border" role="status">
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
      
      {/* ========================================
          PHASE II REQUIREMENT: Show total instances and pages
          ======================================== */}
      <p className="text-center text-muted mb-5">
        Showing {concerts.length} of {totalConcerts} concerts
        <br />
        <small>Page {currentPage} of {totalPages}</small>
      </p>

        <SearchBar onSearch={querySubmitted}/>
        <Filters onOpen={() => setShowFilter(true)}/>
        <ConcertFilter show={showFilter} onClose={() => setShowFilter(false)} onApplyFilter={handleApplyFilter} />

      {/* ========================================
          ARTIST GRID (at least 9 instances visible)
          ======================================== */}
      <div className="row g-4">
        {concerts.map(concert => ( 
          <div key={concert.event_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
               <h5 
                className="card-title text-primary"
                dangerouslySetInnerHTML={{ __html: highlightText(concert.Event_name, searchQuery) }}
              ></h5>
                <hr />
                
                {/* ========================================
                    5+ ATTRIBUTES (Phase II requirement)
                    ======================================== */}
                
                <p className="mb-2">
                  <strong>Venue:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(concert.Venue_name || 'N/A', searchQuery),
                    }}
                  />
                </p>

                <p className="mb-2">
                  <strong>Location:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(
                        `${concert.City}${concert.State ? ', ' + concert.State : ''}, ${
                          concert.Country === 'United States Of America' ? 'USA' : concert.Country
                        }`,
                        searchQuery
                      ),
                    }}
                  />
                </p>

                <p className="mb-2">
                  <strong>Genre:</strong>{' '}
                  {concert.genre_id != null ? (
                    <Link
                      to={`/genres/${concert.genre_id}`}
                      className="text-decoration-none"
                      dangerouslySetInnerHTML={{
                        __html: highlightText(concert.genre_name || 'N/A', searchQuery),
                      }}
                    />
                  ) : (
                    'N/A'
                  )}
                </p>

                <p className="mb-3">
                  <strong>Date:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(concert.Date || 'N/A', searchQuery),
                    }}
                  />
                </p>
                
                {/* Link to instance page */}
                <Link to={`/concerts/${concert.event_id}`} className="btn btn-primary w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ========================================
          PAGINATION CONTROLS (Phase II requirement)
          Include: first, previous, next, last, page numbers
          ======================================== */}
      <div className="d-flex justify-content-center mt-5 mb-5">
        <nav aria-label="Artist pagination">
          <ul className="pagination">
            {/* First Page */}
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToFirstPage}
                disabled={currentPage === 1}
              >
                First
              </button>
            </li>
            
            {/* Previous Page */}
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
              >
                Previous
              </button>
            </li>
            
            {/* Current Page Indicator */}
            <li className="page-item active">
              <span className="page-link">
                Page {currentPage} of {totalPages}
              </span>
            </li>
            
            {/* Next Page */}
            <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </li>
            
            {/* Last Page */}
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