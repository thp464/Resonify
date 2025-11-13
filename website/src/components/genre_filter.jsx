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

function GenreFilter({ show, onClose, onApplyFilter }) {
  const [sortOption, setSortOption] = useState("");
  const [subtag, setSubtag] = useState("");
  const [subtagList, setSubtagList] = useState([]);

  // When overlay opens, sync local state from global filter/sort
  useEffect(() => {
    if (show) {
      setSortOption(getSortOptionAPI() || "");
      const filters = getFilterOptionAPI() || {};
      setSubtag(filters.subtag || "");
    }
  }, [show]);

  // Load distinct subtags once
  useEffect(() => {
    async function loadSubtags() {
      try {
        const response = await fetch("http://localhost:5000/api/genres?per_page=9999");
        const data = await response.json();
        if (data.genres) {
          const unique = [...new Set(data.genres.map(g => g.Subtag).filter(Boolean))];
          setSubtagList(unique);
        }
      } catch (err) {
        console.error("Failed to load subtags", err);
      }
    }
    loadSubtags();
  }, []);

  const handleApply = () => {
  // tell the global filter store "we are filtered"
  setIsFiltered(true);

  // save sort choice
  setSortOptionAPI(sortOption);

  // save filter choice globally
  setFilterOptionAPI({ subtag });

  // ✅ tell parent exactly what was applied
  onApplyFilter({ subtag });

  onClose();
};

const handleReset = () => {
  setIsFiltered(false);
  setSortOptionAPI("");
  clearFilterOptionAPI();
  setSubtag("");

  
  onApplyFilter({ subtag: "" });

  onClose();
};

  return (
    <div className={`overlay h-100 d-flex flex-column fixed-top text-light ${show ? "show" : ""}`}>

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
        <h4 className="m-0">Filter & Sort</h4>
        <CloseButton onClick={onClose} />
      </div>

      <hr />

      {/* FILTER SECTION */}
      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5 className="text-start">Filter</h5>
      </div>

      {/* Subtag Dropdown */}
      <div className="row g-4 m-4 text-start">
        <div className="col-12">
          <span className="form-label">Subtag</span>

          <select
            className="form-select"
            value={subtag}
            onChange={(e) => {
              const value = e.target.value;
              setSubtag(value);
              // keep global filter store in sync live
              setFilterOptionAPI({ subtag: value });
            }}
          >
            <option value="">All Subtags</option>
            {subtagList.map((s, idx) => (
              <option key={idx} value={s}>{s}</option>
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
        {/* Sort by Name */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Name</span>
            <input
              type="radio"
              name="sort"
              value="Name"
              checked={sortOption === "Name"}
              onChange={() => setSortOption("Name")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by Instrumentation */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Instrumentation</span>
            <input
              type="radio"
              name="sort"
              value="Instrumentation"
              checked={sortOption === "Instrumentation"}
              onChange={() => setSortOption("Instrumentation")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by Mood */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Mood</span>
            <input
              type="radio"
              name="sort"
              value="Mood"
              checked={sortOption === "Mood"}
              onChange={() => setSortOption("Mood")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by Origin */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Origin</span>
            <input
              type="radio"
              name="sort"
              value="Origin"
              checked={sortOption === "Origin"}
              onChange={() => setSortOption("Origin")}
            />
          </div>
          <hr />
        </div>
      </div>

      {/* APPLY / RESET BUTTONS */}
      <div className="d-flex flex-column mt-auto mb-4 w-100">
        <hr />
        <div className="d-flex justify-content-between">
          <button className="btn btn-primary ms-2 me-2 w-100" onClick={handleReset}>
            Reset
          </button>
          <button className="btn btn-primary ms-2 me-2 w-100" onClick={handleApply}>
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}

export default GenreFilter;
