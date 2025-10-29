import { useState, useEffect  } from "react";
import "../styles/filter_overlay.css"
import CloseButton from 'react-bootstrap/CloseButton';
import { FaArrowRight } from 'react-icons/fa';
import { setIsFiltered, setSortOptionAPI, setFilterOptionAPI, getSortOptionAPI } from "../services/filterAPI";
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
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h4 className="m-0">Filter & Sort</h4>
          <CloseButton className="d-inline" onClick={onClose} />
        </div>
        <hr></hr>
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Filter</h5>
        </div>
        <div className="row g-4 m-4 text-start">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Genre</span>
              <FaArrowRight size={22} />
            </div>
            <hr></hr>
          </div>
        </div>
        <div className="row g-4 m-4 text-start">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Location</span>
              <FaArrowRight size={22} />
            </div>
            <hr></hr>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-center mt-4 ms-3 me-3">
          <h5 className="text-start">Sort By</h5>
        </div>
        <div className="row g-4 m-4 text-start">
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
            <hr></hr>     
          </div>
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
            <hr></hr>     
          </div>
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
            <hr></hr>     
          </div>
        </div>

        <div className="d-flex flex-column mt-auto mb-4 w-100">
          <hr></hr>
          <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-primary ms-2 me-2 w-100" onClick={() => {handleReset();}}>
              Reset Filter
            </button>
            <button type="button" className="btn btn-primary ms-2 me-2 w-100" onClick={() => {handleApply();}}>
              Apply Filter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ConcertFilter;