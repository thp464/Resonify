import '../styles/global.css'
import Instance_Card from '../components/instance_card'
import SearchBar from "../components/search_bar.jsx";
import Filters from '../components/filters.jsx';
import FilterOverlay from '../components/filter_overlay.jsx'
import { useState, useEffect } from "react";


function Model_Template() {
    // const values = [
    //     ['Name', 'Description 1', "Description 2", 'Description 3', "Description 4"],
    // ];
    // const keyNames = ['Name', 'Attribute 1', 'Attribute 2', 'Attribute 3', 'Attribute 4'];
    // const links = {}    
    const [showFilter, setShowFilter] = useState(false);
    const [grid, setGrid] = useState([])

    useEffect(() => {
    fetch("http://localhost:5000/model")
        .then(res => res.json())
        .then(data => setGrid(data))
        .catch(err => console.error("Error fetching artists:", err));
    }, []);
  return (
    <div className="container text-center mt-5 pt-5">
        <h1 className="text-center mb-4 mt-5">Title</h1>
        <p className="text-center text-muted mb-5">
            Description
        </p>
        <SearchBar />
        <Filters onOpen={() => setShowFilter(true)}/>
        <FilterOverlay show={showFilter} onClose={() => setShowFilter(false)} />
        <hr></hr>
        <div className="row g-4">
            {grid.map((artist, idx) => {
                const keys = Object.keys(artist);  
                const values = Object.values(artist);

                return (
                    <div className="col-md-3" key={idx}>
                        <Instance_Card
                            keyNames={keys}
                            values={values}
                            links={{}}
                        />
                    </div>
                );
            })}
        </div>
    </div>
  );
}

export default Model_Template;