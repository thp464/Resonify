import { FaSearch } from "react-icons/fa"; 

function SearchBar() {
  return (
    <div className="d-flex justify-content-center m-5">
      <div className="input-group" style={{ maxWidth: "400px", width: "100%" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search..."
          aria-label="Search"
        />
        <span 
          className="input-group-text bg-primary text-white"
          style={{ cursor: "pointer"}}
        >
          <FaSearch />
        </span>
      </div>
    </div>
  );
}

export default SearchBar;