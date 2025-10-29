import { FaFilter } from 'react-icons/fa';
import { getSortOptionAPI } from '../services/filterAPI';

function Filters({ onOpen }) {
  const sortOption = getSortOptionAPI();

  return (
    <div className="d-flex align-items-center">
      {/* Main Filters Button */}
      <button className="btn btn-secondary d-flex align-items-center me-2" onClick={onOpen}> 
        Filters
        <span className="ps-2">
           <FaFilter /> 
        </span>
      </button>


      {sortOption && (
        <div
          className="btn btn-secondary d-flex align-items-center"
          style={{
            height: '38px', 
            fontSize: '0.875rem', 
            padding: '0 0.75rem' 
          }}
        >
          Sort By: {sortOption}
        </div>
      )}
    </div>
  );
}

export default Filters;