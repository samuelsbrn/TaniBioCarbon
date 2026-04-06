import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import JualLimbah from './pages/JualLimbah';
import BeliBiomassa from './pages/BeliBiomassa';
import KreditKarbon from './pages/KreditKarbon';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <div className="app-container">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jual-limbah" element={<JualLimbah />} />
          <Route path="/beli-biomassa" element={<BeliBiomassa />} />
          <Route path="/kredit-karbon" element={<KreditKarbon />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
