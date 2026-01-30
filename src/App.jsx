import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Values from './components/Values';
import SocialRole from './components/SocialRole';
import Leadership from './components/Leadership';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header currentPage={currentPage} navigateTo={navigateTo} />
      
      {currentPage === 'home' && (
        <>
          <Hero navigateTo={navigateTo} />
          <About />
        </>
      )}
      
      {currentPage === 'about' && <About />}
      {currentPage === 'values' && <Values />}
      {currentPage === 'social-role' && <SocialRole />}
      {currentPage === 'leadership' && <Leadership />}
      {currentPage === 'gallery' && <Gallery />}
      {currentPage === 'contact' && <Contact />}
      
      <Footer navigateTo={navigateTo} />
    </div>
  );
}

export default App;
