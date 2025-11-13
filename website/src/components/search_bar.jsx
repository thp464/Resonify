import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function SearchBar({ onSearch, suggestionText, suggestions = [] }) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (searchQuery = query) => {
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) return;

    // If parent provided a local callback (model page), use it
    if (onSearch) {
      onSearch(trimmedQuery);
    } else {
      // Global search from homepage
      navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    }
    
    setQuery(trimmedQuery);
    setIsFocused(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    handleSearch(suggestion);
  };

  return (
    <div className="d-flex justify-content-center m-5">
      <div className="input-group position-relative" style={{ maxWidth: "400px", width: "100%" }}>
        <input
          type="text"
          className="form-control"
          placeholder={suggestionText || "Search..."}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
        />
        <span
          role="button"
          className="input-group-text bg-primary text-white"
          style={{ cursor: "pointer" }}
          onClick={() => handleSearch()}
        >
          <FaSearch />
        </span>
        {/* Dropdown Suggestions */}
        {isFocused && !query && suggestions.length > 0 && (
          <div 
            className="position-absolute w-100 bg-white border rounded shadow-sm"
            style={{ 
              top: "100%", 
              left: 0, 
              zIndex: 1000,
              maxHeight: "300px",
              overflowY: "auto"
            }}
          >
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="p-3 border-bottom d-flex align-items-center"
                style={{ 
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                  color: "#333",
                  fontSize: "14px"
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#f8f9fa"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "white"}
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <FaSearch className="me-2 text-muted" size={14} />
                <span>{suggestion}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;