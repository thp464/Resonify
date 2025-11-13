import { useState, useEffect } from "react";
import "../styles/filter_overlay.css";
import CloseButton from "react-bootstrap/CloseButton";
import { setIsFiltered, setSortOptionAPI, getSortOptionAPI } from "../services/filterAPI";

function ConcertFilter({ show, onClose, onApplyFilter }) {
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
          <h4 className="m-0">Filter & Sort</h4>
          <CloseButton onClick={onClose} />
        </div>

        <hr />

        {/* FILTER SECTION */}
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Filter</h5>
        </div>

  
        {/* SORT SECTION */}
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Sort By</h5>
        </div>

        <div className="row g-4 m-4 text-start">

          {/* Sort by Name */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Name</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Event_name"
                  checked={sortOption === "Event_name"}
                  onChange={() => setSortOption("Event_name")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Sort by Venue */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Venue</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Venue_name"
                  checked={sortOption === "Venue_name"}
                  onChange={() => setSortOption("Venue_name")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Sort by Date */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Date</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Date"
                  checked={sortOption === "Date"}
                  onChange={() => setSortOption("Date")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Sort by City */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>City</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="City"
                  checked={sortOption === "City"}
                  onChange={() => setSortOption("City")}
                />
              </div>
            </div>
            <hr />
          </div>

          {/* Sort by Country */}
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Country</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Country"
                  checked={sortOption === "Country"}
                  onChange={() => setSortOption("Country")}
                />
              </div>
            </div>
            <hr />
          </div>


        </div>

        {/* APPLY / RESET BUTTONS */}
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

export default ConcertFilter;
