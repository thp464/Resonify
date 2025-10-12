import '../styles/home.css'
import '../styles/global.css'
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Splash Page */}
      <section id="landing_page" class="hero-section text-white mt-0 flex-grow-1 d-flex align-items-center justify-content-center text-center">
        <div className="container">
          <h1 className="display-3 fw-bold mb-5">Support Your Local Artist</h1>
          <h3 className="display-5 mb-5">
            Discover and connect with talented artists in your area.
          </h3>
          <Link to="/artists" id="get_started_btn" className="btn btn-lg fs-2 fw-bold">
            <pre> Get Started {">"}</pre>
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;