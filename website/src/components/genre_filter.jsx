import { useState, useEffect } from "react";
import CloseButton from "react-bootstrap/CloseButton";
import "../styles/filter_overlay.css";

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

  useEffect(() => {
    if (show) {
      setSortOption(getSortOptionAPI() || "");
      const filters = getFilterOptionAPI() || {};
      setSubtag(filters.subtag || "");
    }
  }, [show]);

  useEffect(() => {
    async function loadSubtags() {
      try {
        const res = await fetch("https://www.resonify.me/api/genres/subtags");
        const data = await res.json();
        setSubtagList(data);
      } catch (err) {
        console.error("Failed to load subtags", err);
      }
    }
    loadSubtags();
  }, []);

  const apply = () => {
    setIsFiltered(true);
    setSortOptionAPI(sortOption);
    setFilterOptionAPI({ subtag });
    onApplyFilter({ subtag });
    onClose();
  };

  const reset = () => {
    clearFilterOptionAPI();
    setIsFiltered(false);
    setSortOptionAPI("");
    setSubtag("");
    onApplyFilter({ subtag: "" });
    onClose();
  };

  return (
    <div className={`overlay h-100 d-flex flex-column fixed-top text-light ${show ? "show" : ""}`}>
      <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
        <h4>Filter & Sort</h4>
        <CloseButton onClick={onClose} />
      </div>

      <hr />

      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5>Filter</h5>
      </div>

      {/* Subtag dropdown */}
      <div className="row g-4 m-4 text-start">
        <div className="col-12">
          <span className="form-label">Subtag</span>
          <select
            className="form-select"
            value={subtag}
            onChange={(e) => setSubtag(e.target.value)}
          >
            <option value="">All Subtags</option>
            {subtagList.map((s, i) => (
              <option key={i} value={s}>
                {s}
              </option>
            ))}
          </select>
          <hr />
        </div>
      </div>

      {/* Sort */}
      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5>Sort By</h5>
      </div>

      <div className="row g-4 m-4 text-start">
        {["Name", "Instrumentation", "Mood", "Origin"].map((col) => (
          <div className="col-12" key={col}>
            <div className="d-flex justify-content-between align-items-center">
              <span>{col}</span>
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

export default GenreFilter;
