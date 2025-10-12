import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/genre.css';

function GenreInstance3() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Genre Info */}
      <section className="genre-hero">
        <div className="container text-center">
          <h1 className="genre-name">Loop Pedal/Indie</h1>
          <p className="genre-info">Origin: 2010s Global | Mood: Layered, Experimental | Instruments: Guitar, vocals, multiple instruments with loop pedal</p>
          <img 
            src="https://liveforlivemusic.com/wp-content/uploads/2021/01/tash-sultana-pretty-lady-studio-jam-1200x630.jpg"
            className="img-fluid my-3" 
            alt="Musician with guitar and pedals on stage" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
        </div>
      </section>

      {/* Video Introduction */}
      <section className="video-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">What is Loop Pedal/Indie Music?</h2>
          <div className="ratio ratio-16x9" style={{maxWidth: '800px', margin: '0 auto'}}>
            <iframe 
              src="https://www.youtube.com/embed/furFmPEHAJg" 
              title="Introduction to Loop Pedal Music"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-center mt-3 text-muted">
            An introduction to Indie genre
          </p>
        </div>
      </section>

      {/* Why Underserved */}
      <section className="underserved-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">Why This Genre Needs Support</h2>
          <div className="row">
            <div className="col-md-8 offset-md-2">
              <p className="lead">
                Loop pedal/indie artists represent a unique and underserved segment of the music industry. 
                These solo performers create entire orchestral soundscapes in real-time, yet face numerous 
                challenges in gaining recognition and sustainable careers:
              </p>
              <ul className="fs-5">
                <li className="mb-3">
                  <strong>High Technical Barrier:</strong> Loop pedal performance requires extraordinary 
                  multi-instrumental skill, perfect timing, and technical expertise. The complexity makes it 
                  difficult for artists to achieve viral success compared to traditional band formats or 
                  DJ performances.
                </li>
                <li className="mb-3">
                  <strong>Genre Ambiguity:</strong> These artists don't fit neatly into traditional music 
                  categories (rock, pop, electronic), making them harder to discover on streaming platforms 
                  and playlist algorithms that rely on genre classification.
                </li>
                <li className="mb-3">
                  <strong>Live Performance Economics:</strong> As solo acts, loop artists face challenges 
                  competing with full bands for festival slots and venue bookings. They often command lower 
                  fees despite creating equally complex sonic experiences, making sustainable touring difficult.
                </li>
                <li className="mb-3">
                  <strong>Independent Artist Struggles:</strong> Most loop pedal artists operate independently 
                  without major label support, handling their own production, marketing, and distribution. This 
                  limits their ability to reach broader audiences despite having exceptional talent.
                </li>
              </ul>
              <p>
                By discovering and supporting loop pedal/indie artists, you encourage musical innovation and 
                help sustain a genre that pushes the boundaries of what's possible as a solo performer. Artists 
                like Tash Sultana prove that one person with the right tools can create music as rich and complex 
                as any full band, but they need audience support to continue their craft and inspire the next 
                generation of loop artists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="resources-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Explore a Playlist!</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title">Spotify Playlist</h5>
                  <p className="card-text">Curated collection of loop pedal artists and live looping performances</p>
                  <a 
                    href="https://open.spotify.com/search/loop%20pedal%20music" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-success"
                  >
                    Listen on Spotify
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artists in Genre */}
      <section className="artists-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center">Artists in this Genre</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/artist/3" className="btn btn-outline-primary">Tash Sultana</Link>
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="events-section py-5">
        <div className="container">
          <h2 className="section-title text-center">Concerts Featuring Loop Pedal/Indie</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/concert/3" className="btn btn-outline-success">Intimate Sessions - Melbourne</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-4 text-center mt-auto bg-dark text-white">
        <div className="container">
          <p className="mb-0">
            &copy; 2025 <strong>RESONIFY</strong> | 
            <Link to="/" className="text-decoration-none" style={{color: '#9C27B0'}}>Home</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default GenreInstance3;