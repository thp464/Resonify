import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { fetchAllGenres } from "../services/api";
import Filters from "../components/filters.jsx";
import GenreFilter from "../components/genre_filter.jsx";
import SearchBar from "../components/search_bar.jsx";
import { setSortOptionAPI, setIsFiltered } from "../services/filterAPI";
import { highlightText } from "../utils/highlight";
import "../styles/model.css";

function Genres() {
  const location = useLocation();

  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalGenres, setTotalGenres] = useState(0);

  const ITEMS_PER_PAGE = 9;

  const [showFilter, setShowFilter] = useState(false);
  const [isFilterApplied, setIsFilterApplied] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");

  const handleApplyFilter = () => {
    setIsFilterApplied((prev) => !prev);
  };

  useEffect(() => {
    setIsFiltered(false);
    setSortOptionAPI("");
    setCurrentPage(1);
    setSearchQuery("");
  }, [location.pathname]);

  useEffect(() => {
    async function loadGenres() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchAllGenres(currentPage, ITEMS_PER_PAGE, searchQuery);

        setGenres(data.genres || []);
        setTotalPages(data.total_pages || 1);
        setTotalGenres(data.total_items || 0);
      } catch (err) {
        setError("Failed to load genres");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadGenres();
  }, [currentPage, isFilterApplied, searchQuery]);

  if (loading)
    return (
      <div className="container mt-5 pt-5 text-center">
        <div className="spinner-border text-purple" role="status" />
        <p className="mt-3">Loading genres...</p>
      </div>
    );

  if (error)
    return (
      <div className="container mt-5 pt-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );

  return (
    <div className="container mt-5 pt-5">
      <h1 className="text-center mb-4 mt-5">Genres</h1>

      <p className="text-center text-muted mb-5">
        Showing {genres.length} of {totalGenres} genres
        <br />
        <small>Page {currentPage} of {totalPages}</small>
      </p>

      <SearchBar onSearch={setSearchQuery} />
      <Filters onOpen={() => setShowFilter(true)} />
      <GenreFilter show={showFilter} onClose={() => setShowFilter(false)} onApplyFilter={handleApplyFilter} />

      <div className="row g-4">
        {genres.map((genre) => (
          <div key={genre.genre_id} className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5
                  className="card-title text-purple"
                  dangerouslySetInnerHTML={{
                    __html: highlightText(genre.Name, searchQuery),
                  }}
                ></h5>
                <hr />

                <p
                  dangerouslySetInnerHTML={{
                    __html: `<strong>Mood:</strong> ${highlightText(
                      genre.Mood || "N/A",
                      searchQuery
                    )}`,
                  }}
                ></p>

                <p
                  dangerouslySetInnerHTML={{
                    __html: `<strong>Instrumentation:</strong> ${highlightText(
                      genre.Instrumentation || "N/A",
                      searchQuery
                    )}`,
                  }}
                ></p>

                <p
                  dangerouslySetInnerHTML={{
                    __html: `<strong>Subtag:</strong> ${highlightText(
                      genre.Subtag || "N/A",
                      searchQuery
                    )}`,
                  }}
                ></p>

                <p
                  dangerouslySetInnerHTML={{
                    __html: `<strong>Origin:</strong> ${highlightText(
                      genre.Origin || "N/A",
                      searchQuery
                    )}`,
                  }}
                ></p>

          <Link
            to={`/genres/${genre.genre_id}`}
            className="btn btn-secondary w-100"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  ))}
</div>

      {/* Pagination */}
      <div className="d-flex justify-content-center mt-5 mb-5">
        <ul className="pagination">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage(1)}>
              First
            </button>
          </li>

          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}>
              Previous
            </button>
          </li>

          <li className="page-item active">
            <span className="page-link">Page {currentPage} of {totalPages}</span>
          </li>

          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}>
              Next
            </button>
          </li>

          <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setCurrentPage(totalPages)}>
              Last
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Genres;
