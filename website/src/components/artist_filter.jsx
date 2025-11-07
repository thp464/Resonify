import { useState, useEffect  } from "react";
import "../styles/filter_overlay.css"
import CloseButton from 'react-bootstrap/CloseButton';
import { FaArrowRight } from 'react-icons/fa';
import { setIsFiltered, setSortOptionAPI, setFilterOptionAPI, getSortOptionAPI } from "../services/filterAPI";
function ArtistFilter({ show, onClose, onApplyFilter }) {

  const [sortOption, setSortOption] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [followersMin, setFollowersMin] = useState("");
  const [followersMax, setFollowersMax] = useState("");

  const handleApply = () => {
  setIsFiltered(true);
  setSortOptionAPI(sortOption);

  setFilterOptionAPI({
    genre: genreFilter,
    followersMin,
    followersMax
  });

  onApplyFilter(true);
  onClose();
};


  const handleReset = () => {
    setIsFiltered(false);
    setSortOptionAPI("");
    onApplyFilter(false);
    setFilterOptionAPI({});      // <—— clear stored filters
    setGenreFilter("");
    setFollowersMin("");
    setFollowersMax("");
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

  {/* Genre Filter */}
  <div className="col-12">
    <label className="form-label">Genre</label>
    <input
      type="text"
      className="form-control"
      value={genreFilter}
      onChange={(e) => setGenreFilter(e.target.value)}
      placeholder="e.g. Rock"
    />
    <hr />
  </div>

  {/* Min Followers */}
  <div className="col-12">
    <label className="form-label">Min Followers</label>
    <input
      type="number"
      className="form-control"
      value={followersMin}
      onChange={(e) => setFollowersMin(e.target.value)}
      placeholder="e.g. 100000"
    />
    <hr />
  </div>

  {/* Max Followers */}
  <div className="col-12">
    <label className="form-label">Max Followers</label>
    <input
      type="number"
      className="form-control"
      value={followersMax}
      onChange={(e) => setFollowersMax(e.target.value)}
      placeholder="e.g. 1000000"
    />
    <hr />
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
                  value="Name"
                  checked={sortOption === "Name"}
                  onChange={() => setSortOption("Name")}
                />
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Popularity</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Popularity"
                  checked={sortOption === "Popularity"}
                  onChange={() => setSortOption("Popularity")}
                />
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Followers</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Followers"
                  checked={sortOption === "Followers"}
                  onChange={() => setSortOption("Followers")}
                />
              </div>         
            </div>
            <hr></hr>     
          </div>
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <span>Upcoming Events</span>
              <div className="form-check">
                <input
                  type="radio"
                  name="sort"
                  value="Upcoming_Event"
                  checked={sortOption === "Upcoming_Event"}
                  onChange={() => setSortOption("Upcoming_Event")}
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

export default ArtistFilter;