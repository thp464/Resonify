import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/genre.css';

function GenreInstance1() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Genre Info */}
      <section className="genre-hero">
        <div className="container text-center">
          <h1 className="genre-name">Inuit Throat Singing</h1>
          <p className="genre-info">Origin: Arctic regions (Canada, Greenland) | Mood: Traditional, Rhythmic | Instruments: Vocal</p>
          <img 
            src="https://www.arctic-world.com/archivos/throat_singing_inuit.jpg"
            className="img-fluid my-3" 
            alt="Inuit throat singing performance" 
            style={{maxHeight: '300px', objectFit: 'cover', borderRadius: '15px'}}
          />
        </div>
      </section>

      {/* Video Introduction */}
      <section className="video-section py-5 bg-light">
        <div className="container">
          <h2 className="section-title text-center mb-4">What is Inuit Throat Singing?</h2>
          <div className="ratio ratio-16x9" style={{maxWidth: '800px', margin: '0 auto'}}>
            <iframe 
              src="https://www.youtube.com/embed/kbg6BltCr-g" 
              title="Introduction to Inuit Throat Singing"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
          <p className="text-center mt-3 text-muted">
            An introduction to the traditional art of Inuit throat singing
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
                Inuit throat singing represents one of the most underserved and endangered musical traditions 
                in the world. Despite its cultural significance, it faces multiple challenges:
              </p>
              <ul className="fs-5">
                <li className="mb-3">
                  <strong>Cultural Suppression:</strong> Decades of colonial policies actively discouraged 
                  Indigenous cultural practices, resulting in lost knowledge and fewer traditional practitioners.
                </li>
                <li className="mb-3">
                  <strong>Limited Mainstream Exposure:</strong> Indigenous music receives minimal representation 
                  in mainstream media, streaming platforms, and music festivals, making discovery difficult for 
                  global audiences.
                </li>
                <li className="mb-3">
                  <strong>Geographic Isolation:</strong> Many Inuit communities are located in remote Arctic 
                  regions with limited infrastructure for recording, promoting, or distributing their music.
                </li>
                <li className="mb-3">
                  <strong>Language Barriers:</strong> Performed primarily in Inuktitut and other Indigenous 
                  languages, the music faces challenges reaching non-Indigenous audiences without cultural context.
                </li>
              </ul>
              <p>
                By discovering and supporting Inuit throat singing, you help preserve an irreplaceable cultural 
                heritage, provide economic opportunities for Indigenous artists, and contribute to the revitalization 
                of traditional knowledge. Contemporary artists like Tanya Tagaq are innovating the form while 
                maintaining its cultural roots, creating bridges between traditional and modern audiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="resources-section py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Explore a Playplist!</h2>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <h5 className="card-title">Spotify Playlist</h5>
                  <p className="card-text">Curated collection of Inuit throat singing and contemporary Indigenous music</p>
                  <a 
                    href="https://open.spotify.com/search/inuit%20throat%20singing" 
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
            <Link to="/artist/1" className="btn btn-outline-primary">Tanya Tagaq</Link>
          </div>
        </div>
      </section>

      {/* Related Events */}
      <section className="events-section py-5">
        <div className="container">
          <h2 className="section-title text-center">Concerts Featuring Inuit Throat Singing</h2>
          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link to="/concert/1" className="btn btn-outline-success">Indigenous Voices Festival - Toronto</Link>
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

export default GenreInstance1;