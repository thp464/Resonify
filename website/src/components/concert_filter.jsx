import { useState, useEffect } from "react";
import "../styles/filter_overlay.css";
import CloseButton from "react-bootstrap/CloseButton";

import {
  setIsFiltered,
  setSortOptionAPI,
  getSortOptionAPI,
  getFilterOptionAPI,
  setFilterOptionAPI,
  clearFilterOptionAPI
} from "../services/filterAPI";

function ConcertFilter({ show, onClose, onApplyFilter }) {
  const [sortOption, setSortOption] = useState("");
  const [genre, setGenre] = useState("");
  const [genreList, setGenreList] = useState([]); // 👈 dynamic genres

  // Load saved filter + saved sort when panel opens
  useEffect(() => {
    if (show) {
      setSortOption(getSortOptionAPI() || "");
      const filters = getFilterOptionAPI() || {};
      setGenre(filters.genre || "");
    }
  }, [show]);

  // Fetch distinct genres (REAL data)
  useEffect(() => {
    async function loadGenres() {
      try {
        const res = await fetch("https://www.resonify.me/api/distinct/genres");
        const data = await res.json();

        const genres = data.genres || data || [];
        setGenreList(genres);
      } catch (err) {
        console.error("Failed to load genres", err);
      }
    }
    loadGenres();
  }, []);

  const apply = () => {
    setIsFiltered(true);
    setSortOptionAPI(sortOption);

    const filters = {};
    if (genre) filters.genre = genre;

    setFilterOptionAPI(filters);
    onApplyFilter(filters);

    onClose();
  };

  const reset = () => {
    clearFilterOptionAPI();
    setIsFiltered(false);
    setSortOptionAPI("");

    setGenre("");

    onApplyFilter({});
    onClose();
  };

  return (
    <div
      className={`overlay h-100 d-flex flex-column fixed-top text-light ${
        show ? "show" : ""
      }`}
    >
      <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
        <h4 className="m-0">Filter & Sort</h4>
        <CloseButton onClick={onClose} />
      </div>

      <hr />

      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5 className="text-start">Filter</h5>
      </div>

      {/* GENRE DROPDOWN */}
      <div className="row g-4 m-4 text-start">
        <div className="col-12">
          <span className="form-label">Genre</span>

          <select
            className="form-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {genreList.map((g, i) => (
              <option key={i} value={g}>
                {g}
              </option>
            ))}
          </select>

          <hr />
        </div>
      </div>

      {/* SORT SECTION */}
      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5 className="text-start">Sort By</h5>
      </div>

      <div className="row g-4 m-4 text-start">
        {[
          { label: "Venue", col: "Venue_name" },
          { label: "Date", col: "Date" },
          { label: "City", col: "City" },
          { label: "Name", col: "Event_name" }
        ].map(({ label, col }) => (
          <div className="col-12" key={col}>
            <div className="d-flex justify-content-between align-items-center">
              <span>{label}</span>
              <input
                type="radio"
                name="sort"
                value={col}
                checked={sortOption === col}
                onChange={() => setSortOption(col)}
              />
            </div>
            <hr />
          </div>
        ))}
      </div>

      {/* BUTTONS */}
      <div className="d-flex flex-column mt-auto mb-4 w-100">
        <hr />
        <div className="d-flex justify-content-between">
          <button className="btn btn-primary ms-2 me-2 w-100" onClick={reset}>
            Reset
          </button>
          <button className="btn btn-primary ms-2 me-2 w-100" onClick={apply}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConcertFilter;
