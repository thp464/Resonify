import { useState, useEffect } from "react";
import "../styles/filter_overlay.css";
import CloseButton from "react-bootstrap/CloseButton";
import { setIsFiltered, setSortOptionAPI, getSortOptionAPI } from "../services/filterAPI";

function GenreFilter({ show, onClose, onApplyFilter }) {
  const [sortOption, setSortOption] = useState("");

  const handleApply = () => {
    setIsFiltered(true);
    setSortOptionAPI(sortOption);
    onApplyFilter(true);
    onClose();
  };

  const handleReset = () => {
    setIsFiltered(false);
    setSortOptionAPI("");
    onApplyFilter(false);
    onClose();
  };

  useEffect(() => {
    if (show) {
      setSortOption(getSortOptionAPI() || "");
    }
  }, [show]);

  return (
    <>
      <div className={`overlay h-100 d-flex flex-column fixed-top text-light ${show ? "show" : ""}`}>
        
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h4 className="m-0">Sort</h4>
          <CloseButton onClick={onClose} />
        </div>

        <hr />

        {/* SORT SECTION ONLY — no filters */}
        <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
          <h5 className="text-start">Sort By</h5>
        </div>

        <div className="row g-4 m-4 text-start">

          {/* 1. Name */}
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

          {/* 2. Instrumentation */}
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

          {/* 3. Mood */}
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

          {/* 4. Origin */}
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

          {/* 5. Genre ID (NUM) */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Genre ID</span>
              <input
                type="radio"
                name="sort"
                value="genre_id"
                checked={sortOption === "genre_id"}
                onChange={() => setSortOption("genre_id")}
              />
            </div>
            <hr />
          </div>

        </div>

        {/* Buttons */}
        <div className="d-flex flex-column mt-auto mb-4 w-100">
          <hr />
          <div className="d-flex justify-content-between">
            <button className="btn btn-primary ms-2 me-2 w-100" onClick={handleReset}>
              Reset Filter
            </button>
            <button className="btn btn-primary ms-2 me-2 w-100" onClick={handleApply}>
              Apply Filter
            </button>
          </div>
        </div>

      </div>
    </>
  );
}

export default GenreFilter;
