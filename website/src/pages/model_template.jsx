import '../styles/global.css'
import Instance_Card from '../components/instance_card'
import SearchBar from "../components/search_bar.jsx";
import Filters from '../components/filters.jsx';
import FilterOverlay from '../components/filter_overlay.jsx'
import { useState, useEffect } from "react";


function Model_Template() {  
    const [showFilter, setShowFilter] = useState(false);
    const [grid, setGrid] = useState([])
    const [modelName, setModelName] = useState("");
    
    const getModelName = (model) => {
        if ("artist_id" in model) {
        setModelName("Artists");
        } else if ("concert_id" in model) {
        setModelName("Concerts");
        } else if ("genre_id" in model) {
        setModelName("Genres");
        }
    };

    useEffect(() => {
        fetch("http://localhost:5000/model")
        .then(res => res.json())
        .then(data => {
            setGrid(data);
            getModelName(data[0] || {})
        })
        .catch(err => console.error("Error fetching model:", err));
    }, []);

  return (
    <div className="container text-center pt-5">
        <h1 className="text-center mb-4 mt-5 text-light">{modelName}</h1>
        <h4 className="text-center mb-5 text-light">
            Total: {grid.length} {' '}{modelName}
        </h4>
        <SearchBar />
        <Filters onOpen={() => setShowFilter(true)}/>
        <FilterOverlay show={showFilter} onClose={() => setShowFilter(false)} />
        <hr></hr>
        <div className="row g-4">
            {grid.map((artist, idx) => {
                return (
                    <div className="col-md-3" key={idx}>
                        <Instance_Card
                            data={artist}
                        />
                    </div>
                );
            })}
        </div>
    </div>
  );
}

export default Model_Template;