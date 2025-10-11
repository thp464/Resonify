import { FaFilter } from "react-icons/fa"; 

function Filters() {
  return (
    <button className="btn btn-secondary d-flex align-items-center"> 
        Filters
        <span className="ps-2">
           <FaFilter /> 
        </span>
        
    </button>
  );
}

export default Filters;