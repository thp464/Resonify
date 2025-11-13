import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllGenres } from '../services/api';
import Filters from '../components/filters.jsx';
import GenreFilter from '../components/genre_filter.jsx';
import SearchBar from "../components/search_bar.jsx";
import { setSortOptionAPI, setIsFiltered } from '../services/filterAPI';
import '../styles/model.css';
import { useLocation } from "react-router-dom";
import { highlightText } from "../utils/highlight";





function Genres() {
  //const [appliedSubtag, setAppliedSubtag] = useState("");
  const location = useLocation();
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ========================================
  // Pagination state (Phase II requirement)
  // ========================================
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalGenres, setTotalGenres] = useState(0);
  const ITEMS_PER_PAGE = 9; // At least 9 per rubric
  // ========================================
  // Filter overlay state
  // ========================================
  const [showFilter, setShowFilter] = useState(false);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  // ========================================
  // Search Bar
  // ========================================
  const [searchQuery, setsearchQuery] = useState("");

  // ========================================
  // Filters handlers
  // ========================================
  const handleApplyFilter = (isApplyFilter) => {
  // we don't actually care about the boolean value, just flip the state
  setIsFilterApplied(prev => !prev);
};








  // ========================================
  // Search handlers
  // ========================================
  const querySubmitted = (query) => {
    setsearchQuery(query);
  }
  // Reset states when URL changes
  useEffect(() => {
    setIsFiltered(false);
    setSortOptionAPI(""); 
    setCurrentPage(1);
    setsearchQuery("");
  }, [location.pathname]); 
  

  // ========================================
  // Fetch genres with pagination
  // ========================================
  useEffect(() => {
    async function loadGenres() {
      setLoading(true);
      setError(null);
      
      try {
         const data = await fetchAllGenres(currentPage, ITEMS_PER_PAGE, searchQuery);

        
        if (data && data.genres) {
          setGenres(data.genres);
          setTotalPages(data.total_pages);
          setTotalGenres(data.total_items);
        } else {
          setError("No genres found");
        }
      } catch (err) {
        setError("Failed to load genres");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadGenres();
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
  // Loading state
  // ========================================
  if (loading) {
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border text-purple" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading genres from database...</p>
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
            <li>Database has genre data: <code>python website/src/data/genreSQL.py</code></li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4 mt-5">Genres</h1>
     

      
      {/* ========================================
          PHASE II REQUIREMENT: Show total instances and pages
          ======================================== */}
      <p className="text-center text-muted mb-5">
        Showing {genres.length} of {totalGenres} music genres
        <br />
        <small>Page {currentPage} of {totalPages}</small>
      </p>

      <SearchBar onSearch={querySubmitted}/>
      <Filters onOpen={() => setShowFilter(true)} />
      <GenreFilter show={showFilter} onClose={() => setShowFilter(false)} onApplyFilter={handleApplyFilter} />

      {/* ========================================
          GENRE GRID (at least 9 instances visible)
          ======================================== */}
      <div className="row g-4">
        {genres.map(genre => (
          <div key={genre.genre_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5
                 className="card-title text-purple"
                  dangerouslySetInnerHTML={{ __html: highlightText(genre.Name, searchQuery) }}
                ></h5>
                <hr />
                
                {/* ========================================
                    5+ ATTRIBUTES (Phase II requirement)
                    ======================================== */}
                <p className="mb-2">
                  <strong>Mood:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(genre.Mood || 'N/A', searchQuery),
                    }}
                  />
                </p>

                <p className="mb-2">
                  <strong>Instrumentation:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(genre.Instrumentation || 'N/A', searchQuery),
                    }}
                  />
                </p>

                <p className="mb-2">
                  <strong>Subtag:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(genre.Subtag || 'N/A', searchQuery),
                    }}
                  />
                </p>

                <p className="mb-2">
                  <strong>Origin:</strong>{' '}
                  <span
                    dangerouslySetInnerHTML={{
                      __html: highlightText(genre.Origin || 'N/A', searchQuery),
                    }}
                  />
                </p>
                
                {/* ========================================
                    FIXED: Changed from /genre/:id to /genres/:id
                    Must match route in app.jsx: /genres/:id
                    ======================================== */}
                <Link to={`/genres/${genre.genre_id}`} className="btn btn-secondary w-100">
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
        <nav aria-label="Genre pagination">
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

export default Genres;
