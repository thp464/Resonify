import { useState, useEffect } from "react";
import "../styles/filter_overlay.css";
import CloseButton from "react-bootstrap/CloseButton";
import { FaArrowRight } from "react-icons/fa";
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
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h4 className="m-0">Filter & Sort</h4>
          <CloseButton className="d-inline" onClick={onClose} />
        </div>

        <hr />

        {/* Filter Section */}
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Filter</h5>
        </div>
        <div className="row g-4 m-4 text-start">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Subtag</span>
              <FaArrowRight size={22} />
            </div>
            <hr />
          </div>
        </div>

        {/* Sort Section */}
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Sort By</h5>
        </div>
        <div className="row g-4 m-4 text-start">

          {/* Name */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Name</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Name"
                  checked={sortOption === "Name"}
                  onChange={() => setSortOption("Name")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Instrumentation */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Instrumentation</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Instrumentation"
                  checked={sortOption === "Instrumentation"}
                  onChange={() => setSortOption("Instrumentation")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Mood */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Mood</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Mood"
                  checked={sortOption === "Mood"}
                  onChange={() => setSortOption("Mood")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Origin */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Origin</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Origin"
                  checked={sortOption === "Origin"}
                  onChange={() => setSortOption("Origin")}
                />
              </div>
            </div>
            <hr />
          </div>

        </div>

        {/* Buttons */}
        <div className="d-flex flex-column mt-auto mb-4 w-100">
          <hr />
          <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-primary ms-2 me-2 w-100" onClick={handleReset}>
              Reset Filter
            </button>
            <button type="button" className="btn btn-primary ms-2 me-2 w-100" onClick={handleApply}>
              Apply Filter
            </button>
          </div>
        </div>

      </div>
    </>
  );
}

export default GenreFilter;
