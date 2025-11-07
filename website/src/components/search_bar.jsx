import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();


 const handleSearch = () => {
  if (onSearch) {
    onSearch(query);
  } else {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="d-flex justify-content-center m-5">
      <div className="input-group" style={{ maxWidth: "400px", width: "100%" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search..."
          aria-label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown} 
        />
        <span
          className="input-group-text bg-primary text-white"
          style={{ cursor: "pointer" }}
          onClick={handleSearch}
        >
          <FaSearch />
        </span>
      </div>
    </div>
  );
}

export default SearchBar;
