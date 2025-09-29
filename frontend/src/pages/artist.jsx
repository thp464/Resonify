import "../styles/artist.css";
import { Link } from 'react-router-dom';

function Artist() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Artist Info */}
      <section className="artist-hero">
        <div className="container">
          <div className="text-center">
            <h1 className="artist-name">John Doe</h1>
            <p className="artist-info">Genre: Rock | Popularity: 9999 | Language: Jibberish</p>
            <div className="artist-image-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/John_Doe%2C_born_John_Nommensen_Duchac.jpg/800px-John_Doe%2C_born_John_Nommensen_Duchac.jpg" 
                className="artist-image img-fluid" 
                alt="John Doe Artist Photo"
                onError={(e) => {e.target.src='https://randomuser.me/api/portraits/men/75.jpg'}}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section className="media-section">
        <div className="container">
          <h2 className="section-title text-center">Media</h2>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="media-card">
                <h5> Sample Track </h5>
                <audio controls>
                  <source src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav" type="audio/wav" />
                  <source src="sample-audio.mp3" type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="media-card">
                <h5> Music Video (if needed)</h5>
                <div className="youtube-container">
                  <iframe 
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                    title="John Doe Music Video" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="events-section">
        <div className="container">
          <h2 className="section-title text-center">Upcoming Concerts</h2>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="event-card">
                <h5> Rock @ Austin</h5>
                <p className="mb-2"><strong>📍 Austin, TX</strong></p>
                <p className="mb-3"><strong>    Oct 19, 2095</strong></p>
                <Link to="/concert" className="btn btn-primary">Buy Tickets</Link>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="event-card">
                <h5> Live @ NY </h5>
                <p className="mb-2"><strong>📍 NY, NY</strong></p>
                <p className="mb-3"><strong>    Nov 14, 2095</strong></p>
                <a href="#" className="btn btn-primary">Buy Tickets</a>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="event-card">
                <h5> Jam Together </h5>
                <p className="mb-2"><strong>📍 Berlin, Germany</strong></p>
                <p className="mb-3"><strong>    Dec 31, 2099</strong></p>
                <a href="#" className="btn btn-primary">Buy Tickets</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Genres Section */}
      <section className="genres-section">
        <div className="container">
          <h2 className="section-title text-center">Related Genres</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/genre" className="btn btn-outline-secondary">Lo-Fi</Link>
            <Link to="/genre" className="btn btn-outline-secondary">Country</Link>
            <Link to="/genre" className="btn btn-outline-secondary">Pop Rock</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto">
        <div className="container">
          <p className="mb-0">&copy; 2025 <strong>RESONIFY</strong> | <Link to="/" className="text-decoration-none" style={{color: '#4CAF50'}}>Home</Link></p>
        </div>
      </footer>
    </div>
  );
}

export default Artist;