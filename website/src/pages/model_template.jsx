import '../styles/global.css'
import Instance_Card from '../components/instance_card'
import SearchBar from "../components/search_bar.jsx";
import Filters from '../components/filters.jsx';
import FilterOverlay from '../components/filter_overlay.jsx'
import { useState } from "react";


function Model_Template() {
    const values = [
        ['Name', 'Description 1', "Description 2", 'Description 3', "Description 4"],
    ];
    const keyNames = ['Name', 'Attribute 1', 'Attribute 2', 'Attribute 3', 'Attribute 4'];
    const links = {}    
    const [showFilter, setShowFilter] = useState(false);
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
            <div className="col-md-3">
                <Instance_Card keyNames={keyNames} values={values[0]} links={links[0]} />
            </div>
            <div className="col-md-3">
                <Instance_Card keyNames={keyNames} values={values[0] } links={links[0]} />
            </div>
            <div className="col-md-3">
                <Instance_Card keyNames={keyNames} values={values[0]} links={links[0]} />
            </div>
            <div className="col-md-3">
                <Instance_Card keyNames={keyNames} values={values[0]} links={links[0]} />
            </div>
        </div>
    </div>
  );
}

export default Model_Template;