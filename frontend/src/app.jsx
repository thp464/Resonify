import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import React from 'react';
import Home from './pages/home';
import About from './pages/about';
import NavBar from './components/navbar';
import Model from './pages/model';

// INSTANCES
import Artist from './pages/artist';
import Concert from './pages/concert';
import Genre from './pages/genre';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* Add your new routes */}
        <Route path="/artist" element={<Artist />} />
        <Route path="/concert" element={<Concert />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/model" element={<Model />} />
      </Routes>
    </Router>
  );
}

export default App;