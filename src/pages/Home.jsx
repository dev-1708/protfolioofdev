import React from 'react';
import Navbar from '../components/Navbar';
import CyberCursor from '../components/CyberCursor';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import Certificates from '../components/Certificates';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = ({ darkMode, toggleTheme }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <CyberCursor />
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <main className="flex-grow">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Achievements />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Home;
