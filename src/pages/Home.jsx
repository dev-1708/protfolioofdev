import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Achievements from '../components/Achievements';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = ({ darkMode, toggleTheme }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <main className="flex-grow">
        <Hero />
        <About />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
