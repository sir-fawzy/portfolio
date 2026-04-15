import React from 'react';
import { Terminal, Shield, Code2, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="about" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px', // account for navbar
      position: 'relative',
    }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '4rem', alignItems: 'center' }}>
        
        {/* Text Content */}
        <div style={{ zIndex: 10 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'var(--glass-bg)', borderRadius: '99px', border: '1px solid var(--accent-primary)', marginBottom: '1.5rem', color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 600 }}>
            <Terminal size={16} />
            <span>Hello World, I'm</span>
          </div>
          
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Olayiwola <br /> <span className="text-gradient">Ajibode</span>
          </h1>
          
          <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '2rem', fontWeight: 500 }}>
            Computer Science Major focusing on <br />
            <span style={{ color: 'var(--text-primary)' }}>Software Engineering</span> & <span style={{ color: 'var(--accent-secondary)' }}>Cybersecurity</span>.
          </h2>
          
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem', maxWidth: '500px' }}>
            I build resilient, high-performance systems and secure web applications. Currently looking to apply my engineering skills to solve complex infrastructure and security challenges.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#projects" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--text-primary)',
              color: 'var(--bg-primary)',
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 600,
              transition: 'transform 0.2s',
            }} className="hover-scale">
              View Work <ArrowRight size={18} />
            </a>
            <a href="#contact" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.8rem 1.5rem',
              borderRadius: '8px',
              fontWeight: 600,
            }} className="hover-scale">
              Contact Me
            </a>
          </div>
        </div>

        {/* Visual Element */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ width: '100%', aspectRatio: '1/1', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, transparent 40%, rgba(14, 165, 233, 0.1) 100%)' }}></div>
            <div style={{ display: 'flex', gap: '2rem', color: 'var(--accent-primary)', opacity: 0.8 }}>
               <Code2 size={80} strokeWidth={1} style={{ transform: 'rotate(-15deg)' }} />
               <Shield size={100} strokeWidth={1} />
            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          #about .container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          #about p {
            margin-left: auto;
            margin-right: auto;
          }
          #about .glass-panel {
            max-width: 300px;
            margin: 0 auto;
          }
        }
      `}} />
    </section>
  );
};

export default Hero;
