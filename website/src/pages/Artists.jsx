import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllArtists } from '../services/api';
import Filters from '../components/filters.jsx';
import ArtistFilter from '../components/artist_filter.jsx';
import SearchBar from "../components/search_bar.jsx";
import { setSortOptionAPI, setIsFiltered } from '../services/filterAPI';
import '../styles/model.css';
import { useLocation } from "react-router-dom";
import { highlightText } from "../utils/highlight";




function Artists() {
  const location = useLocation();
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // ========================================
  // Pagination state
  // ========================================
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalArtists, setTotalArtists] = useState(0);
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

  // Reset states when URL changes
  useEffect(() => {
    setIsFiltered(false);
    setSortOptionAPI(""); 
    setCurrentPage(1);
    setsearchQuery("");
  }, [location.pathname]); 

  // ========================================
  // Fetch artists with pagination
  // ========================================
  useEffect(() => {
    async function loadArtists() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchAllArtists(currentPage, ITEMS_PER_PAGE, searchQuery);
        
      if (data && data.artists) {
        setArtists(data.artists);
        setTotalPages(data.total_pages);
        setTotalArtists(data.total_items);
      } else {
        setError("No artists found");
      }
      } catch (err) {
        setError("Failed to load artists");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    loadArtists();
  }, [currentPage, isFilterApplied, searchQuery]); // Re-fetch when page changes or filter is applied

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
        <p className="mt-3">Loading artists from database...</p>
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
            <li>Database has artist data: <code>python website/src/data/artistSQL.py</code></li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4 mt-5">Artists</h1>
     

      
      {/* ========================================
          PHASE II REQUIREMENT: Show total instances and pages
          ======================================== */}
      <p className="text-center text-muted mb-5">
        Showing {artists.length} of {totalArtists} artists
        <br />
        <small>Page {currentPage} of {totalPages}</small>
      </p>

        <SearchBar onSearch={querySubmitted}/>
        <Filters onOpen={() => setShowFilter(true)}/>
        <ArtistFilter
          show={showFilter}
          onClose={() => setShowFilter(false)}
          onApplyFilter={handleApplyFilter}
        />

      {/* ========================================
          ARTIST GRID (at least 9 instances visible)
          ======================================== */}
      <div className="row g-4">
        {artists.map(artist => (
          <div key={artist.artist_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5
                 className="card-title text-primary"
                 dangerouslySetInnerHTML={{ __html: highlightText(artist.Name, searchQuery) }}
               ></h5>

                <hr />
                
                {/* ========================================
                    5+ ATTRIBUTES (Phase II requirement)
                    ======================================== */}
                <p className="mb-2">
                <strong>Genre:</strong>{' '}
                 <Link
                   to={`/genres/${artist.Genre}`}
                   className="text-decoration-none"
                   dangerouslySetInnerHTML={{
                   __html: highlightText(artist.Genre || 'N/A', searchQuery)
                  }}
                  />
                  </p>

                <p className="mb-2">
                  <strong>Popularity:</strong> {artist.Popularity}
                </p>
                <p className="mb-2">
                  <strong>Followers:</strong> {artist.Followers}
                </p>
                <p className="mb-3">
                  <strong>Upcoming Events:</strong>{' '}
                  <span className={artist.Upcoming_Event ? 'text-success' : 'text-muted'}>
                    {artist.Upcoming_Event ? 'Yes' : 'No'}
                  </span>
                </p>
                
                {/* Link to instance page */}
                <Link to={`/artists/${artist.artist_id}`} className="btn btn-primary w-100">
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

export default Artists;