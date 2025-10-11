import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import React from 'react';
import Home from './pages/home';
import About from './pages/about';
import NavBar from './components/navbar';
import Model_Template from './pages/model_template';

// MODEL PAGES (grid/list views)
import Artists from './pages/Artists';
import Concerts from './pages/Concerts';
import Genres from './pages/Genres';

// ARTIST INSTANCES
import ArtistInstance1 from './pages/artist1';
import ArtistInstance2 from './pages/artist2';
import ArtistInstance3 from './pages/artist3';

// CONCERT INSTANCES
import ConcertInstance1 from './pages/concert1';
import ConcertInstance2 from './pages/concert2';
import ConcertInstance3 from './pages/concert3';

// GENRE INSTANCES
import GenreInstance1 from './pages/genre1';
import GenreInstance2 from './pages/genre2';
import GenreInstance3 from './pages/genre3';

import ModelTemplate from './pages/model_template'

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        
        {/* Model pages - show grids of all instances */}
        <Route path="/artists" element={<Artists />} />
        <Route path="/concerts" element={<Concerts />} />
        <Route path="/genres" element={<Genres />} />
        
        {/* Artist instance pages */}
        <Route path="/artist/1" element={<ArtistInstance1 />} />
        <Route path="/artist/2" element={<ArtistInstance2 />} />
        <Route path="/artist/3" element={<ArtistInstance3 />} />
        
        {/* Concert instance pages */}
        <Route path="/concert/1" element={<ConcertInstance1 />} />
        <Route path="/concert/2" element={<ConcertInstance2 />} />
        <Route path="/concert/3" element={<ConcertInstance3 />} />
        
        {/* Genre instance pages */}
        <Route path="/genre/1" element={<GenreInstance1 />} />
        <Route path="/genre/2" element={<GenreInstance2 />} />
        <Route path="/genre/3" element={<GenreInstance3 />} />

        <Route path="/model" element={<ModelTemplate />} />
      </Routes>
    </Router>
  );
}

export default App;