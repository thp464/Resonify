import '../styles/navbar.css'
import '../styles/global.css'
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid">
            <Link className="navbar-brand" to="/">Resonify</Link>
            <button 
                className="navbar-toggler" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#navbarNav" 
                aria-controls="navbarNav" 
                aria-expanded="false" 
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <Link to="/" className="nav-link px-4" >Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/about" className="nav-link px-4" >About Us</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/artists" className="nav-link px-4" >Artists</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/concerts" className="nav-link px-4" >Concerts</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/genres" className="nav-link px-4" >Genres</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/visualization" className="nav-link px-4" >Visualizations</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/provider_visualization" className="nav-link px-4" >Provider Visualization</Link>
                    </li>
                </ul>
            </div>
            </div>
        </nav>
    </>
  );
}

export default NavBar;