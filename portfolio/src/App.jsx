import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app-container">
      {/* Background blobs for aesthetics */}
      <div className="bg-blob" style={{ top: '10%', left: '10%', width: '300px', height: '300px' }}></div>
      <div className="bg-blob" style={{ top: '50%', right: '5%', width: '400px', height: '400px', background: 'var(--accent-secondary)' }}></div>
      <div className="bg-blob" style={{ bottom: '5%', left: '25%', width: '250px', height: '250px' }}></div>
      
      <Navbar />
      <Hero />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
