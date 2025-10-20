import { Link } from "react-router-dom";

// ========================================
// UPDATED: Added 'type' prop to determine correct link path
// FIXED: Empty links now go to proper URLs
// ========================================

function Instance_Card({ data, type = "artist" }) {
  
  // ========================================
  // NEW CODE: Function to generate correct path based on type
  // ========================================
  const getPath = () => {
    if (type === "artist") return `/artists/${data.artist_id}`;
    if (type === "concert") return `/concerts/${data.concert_id}`;
    if (type === "genre") return `/genres/${data.genre_id}`;
    return "#"; // Fallback if type is invalid
  };
  // ========================================
  // END NEW CODE
  // ========================================

  return (
    <div className="card model-cell h-100 shadow-sm">
      <div className="card-body model-cell-body text-start">
        
        {/* ========================================
            FIXED: Link now uses getPath() instead of empty string
            OLD: <Link to={`${""}`}>
            NEW: <Link to={getPath()}>
            ======================================== */}
        <h5 className="card-title text-primary">
          <Link to={getPath()} className="text-decoration-none">
            {data.Name || data.name || "Unknown"}
          </Link>
        </h5>
        <hr />
        
        {/* ========================================
            IMPROVED: Added fallback values with || operator
            If data.Genre is undefined, shows "N/A" instead of crashing
            ======================================== */}
        <p className="mb-2">
          <strong>Genre: </strong>
          {data.Genre || data.genre || "N/A"}
        </p>
        
        <p className="mb-2">
          <strong>Popularity:</strong> {data.Popularity || data.popularity || "N/A"}
        </p>
        
        <p className="mb-2">
          <strong>Language:</strong> {data.Language || data.language || "N/A"}
        </p>
        
        <p className="mb-3">
          <strong>Upcoming Event:</strong>{" "}
          {data["Upcoming Event"] || data.upcomingEvent ? "Yes" : "No"}
        </p>
      </div>
    </div>
  );
}

export default Instance_Card;

// ========================================
// HOW TO USE THIS COMPONENT:
// 
// In Artists.jsx:
//   <Instance_Card data={artist} type="artist" />
//
// In Concerts.jsx:
//   <Instance_Card data={concert} type="concert" />
//
// In Genres.jsx:
//   <Instance_Card data={genre} type="genre" />
// ========================================