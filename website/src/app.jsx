import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Home from './pages/home';
import About from './pages/about';
import NavBar from './components/navbar';

// MODEL PAGES (grid/list views)
import Artists from './pages/Artists';
import Concerts from './pages/Concerts';
import Genres from './pages/Genres';

// ========================================
// NEW CODE: Import dynamic instance pages
// These replace artist1.jsx, artist2.jsx, etc.
// ========================================
import ArtistPage from './pages/ArtistPage';
import ConcertPage from './pages/ConcertPage';
import GenrePage from './pages/GenrePage';
// ========================================
// END NEW CODE
// ========================================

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
        
        {/* ========================================
            DELETED OLD CODE: (Remove these lines)
            <Route path="/artist/1" element={<ArtistInstance1 />} />
            <Route path="/artist/2" element={<ArtistInstance2 />} />
            <Route path="/artist/3" element={<ArtistInstance3 />} />
            <Route path="/concert/1" element={<ConcertInstance1 />} />
            <Route path="/concert/2" element={<ConcertInstance2 />} />
            <Route path="/concert/3" element={<ConcertInstance3 />} />
            <Route path="/genre/1" element={<GenreInstance1 />} />
            <Route path="/genre/2" element={<GenreInstance2 />} />
            <Route path="/genre/3" element={<GenreInstance3 />} />
            ======================================== */}
        
        {/* ========================================
            NEW CODE: Dynamic instance page routes
            :id is a parameter that captures any number
            /artists/1 → id=1
            /artists/42 → id=42
            /artists/999 → id=999
            All use the same ArtistPage component!
            ======================================== */}
        <Route path="/artists/:id" element={<ArtistPage />} />
        <Route path="/concerts/:id" element={<ConcertPage />} />
        <Route path="/genres/:id" element={<GenrePage />} />
        {/* ========================================
            END NEW CODE
            ======================================== */}
      </Routes>
    </Router>
  );
}

export default App;