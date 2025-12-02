import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Home from './pages/home';
import About from './pages/about';
import NavBar from './components/navbar';

// MODEL PAGES (grid/list views)
import Artists from './pages/Artists';
import Concerts from './pages/Concerts';
import Genres from './pages/Genres';

import ArtistPage from './pages/ArtistPage';
import ConcertPage from './pages/ConcertPage';
import GenrePage from './pages/GenrePage';

import SearchResults from "./pages/SearchResults.jsx";

import Visualization from "./pages/Visualization";
import ProviderVisualization from './pages/ProviderVisualization.jsx';  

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

        <Route path="/artists" element={<Artists />} />
        <Route path="/concerts" element={<Concerts />} />
        <Route path="/genres" element={<Genres />} />
        
        <Route path="/artists/:id" element={<ArtistPage />} />
        <Route path="/concerts/:id" element={<ConcertPage />} />
        <Route path="/genres/:id" element={<GenrePage />} />


        <Route path="/search" element={<SearchResults />} />

        <Route path="/visualization" element={<Visualization />} />
        <Route path="/provider_visualization" element={<ProviderVisualization />} />
      </Routes>
    </Router>
  );
}

export default App;