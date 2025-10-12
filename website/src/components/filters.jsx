import { FaFilter } from "react-icons/fa"; 

function Filters({ onOpen }) {
  return (
    <button className="btn btn-secondary d-flex align-items-center" onClick={onOpen}> 
        Filters
        <span className="ps-2">
           <FaFilter /> 
        </span>
        
    </button>
  );
}

export default Filters;