import { useState, useEffect } from "react";
import "../styles/filter_overlay.css";
import CloseButton from "react-bootstrap/CloseButton";
import { setIsFiltered, setSortOptionAPI, getSortOptionAPI, setFilterOptionAPI, clearFilterOptionAPI } from "../services/filterAPI";

function ConcertFilter({ show, onClose, onApplyFilter }) {
  const [sortOption, setSortOption] = useState("");
  //const [country, setCountry] = useState("");
  //const [countryList, setCountryList] = useState([]);
  const [status, setStatus] = useState("");


  const handleApply = () => {
    setIsFiltered(true);

    // Save sort choice
    setSortOptionAPI(sortOption);

    // // Save filter choice
    // const filters = {};
    // if (country) filters.country = country;
    // setFilterOptionAPI(filters);
    const filters = {};
if (status) filters.status = status;
setFilterOptionAPI(filters);

    setFilterOptionAPI({}); 

    onApplyFilter(true);
    onClose();
  };

  const handleReset = () => {
    setIsFiltered(false);
    setSortOptionAPI("");
    clearFilterOptionAPI();
    //setCountry("");
    onApplyFilter(false);
    onClose();
  };

  useEffect(() => {
    if (show) {
      setSortOption(getSortOptionAPI() || "");
    }
  }, [show]);

//   useEffect(() => {
//   async function loadCountries() {
//     try {
//       const response = await fetch("http://localhost:5000/api/concerts?per_page=9999");
//       const data = await response.json();
//       if (data.concerts) {
//         const unique = [...new Set(data.concerts.map(c => c.Country).filter(Boolean))];
//         setCountryList(unique);
//       }
//     } catch (err) {
//       console.error("Failed to load countries", err);
//     }
//   }
//   loadCountries();
// }, []);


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

     {/* Status Dropdown */}
<div className="row g-4 m-4 text-start">
  <div className="col-12">
    <span className="form-label">Status</span>

    <select
      className="form-select"
      value={status}
      onChange={(e) => setStatus(e.target.value)}
    >
      <option value="">All</option>
      <option value="Available">Available</option>
      <option value="Sold Out">Sold Out</option>
    </select>

    <hr />
  </div>
</div>



      {/* SORT SECTION */}
      <div className="d-flex justify-content-between align-items-center mt-3 ms-3 me-3">
        <h5 className="text-start">Sort By</h5>
      </div>

      <div className="row g-4 m-4 text-start">

        {/* Sort by Venue */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Venue</span>
            <input
              type="radio"
              name="sort"
              value="Venue_name"
              checked={sortOption === "Venue_name"}
              onChange={() => setSortOption("Venue_name")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by Date */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>Date</span>
            <input
              type="radio"
              name="sort"
              value="Date"
              checked={sortOption === "Date"}
              onChange={() => setSortOption("Date")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by City */}
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <span>City</span>
            <input
              type="radio"
              name="sort"
              value="City"
              checked={sortOption === "City"}
              onChange={() => setSortOption("City")}
            />
          </div>
          <hr />
        </div>

        {/* Sort by name */}
        <div className="col-12">
        <div className="d-flex justify-content-between align-items-center">
    <span>Name</span>
    <input
      type="radio"
      name="sort"
      value="Event_name"
      checked={sortOption === "Event_name"}
      onChange={() => setSortOption("Event_name")}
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

export default ConcertFilter;
