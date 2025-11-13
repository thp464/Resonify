import '../styles/home.css';
import '../styles/global.css';
import { Link } from 'react-router-dom';
import SearchBar from "../components/search_bar";

function Home() {
  return (
    <>
      <section
        id="landing_page"
        className="hero-section text-white mt-0 flex-grow-1 d-flex align-items-center justify-content-center text-center"
      >
        <div className="container">

          <h1 className="display-3 fw-bold mb-4">
            Support Your Local Artist
          </h1>

          <div style={{ maxWidth: "500px", margin: "20px auto" }}>
            <SearchBar 
              suggestionText="Search for artists, genres, or songs..."
              suggestions={[
                "Hip Hop artists in Austin",
                "Jazz concerts this week",
                "Rock bands near me",
                "R&B live performances",
                "Indie artists in Texas"
              ]}
            />
          </div>

          <Link to="/artists" id="get_started_btn" className="btn btn-lg fs-2 fw-bold mt-3">
            <pre> Get Started {">"} </pre>
          </Link>

        </div>
      </section>
    </>
  );
}

export default Home;
