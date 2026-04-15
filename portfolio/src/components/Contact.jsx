import React from 'react';
import { Mail, Linkedin, Github, Heart } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" style={{ background: 'var(--bg-tertiary)', position: 'relative', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="glass-panel" style={{
          padding: '4rem 2rem',
          textAlign: 'center',
          maxWidth: '800px',
          margin: '0 auto',
          background: 'linear-gradient(180deg, rgba(14, 165, 233, 0.05) 0%, rgba(17, 24, 39, 0.8) 100%)',
        }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>
            Let's <span>Connect</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2.5rem auto' }}>
            Whether you have a question, a project idea, or just want to discuss software engineering and cybersecurity, my inbox is always open.
          </p>

          <a href="mailto:olayiwola@example.com" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.8rem',
            background: 'var(--accent-primary)',
            color: 'var(--bg-primary)',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1.1rem',
            fontWeight: 600,
            marginBottom: '3rem',
            transition: 'transform 0.2s, box-shadow 0.2s',
            boxShadow: '0 4px 14px rgba(14, 165, 233, 0.4)',
          }} className="hover-scale">
            <Mail size={20} /> Say Hello
          </a>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
            <a href="https://github.com/sir-fawzy" target="_blank" rel="noopener noreferrer" style={{
              color: 'var(--text-secondary)',
              transition: 'color 0.2s, transform 0.2s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }} className="hover-scale">
              <Github size={28} />
              <span style={{ fontSize: '0.8rem' }}>GitHub</span>
            </a>
            
            <a href="https://www.linkedin.com/in/olayiwola-ajibode/" target="_blank" rel="noopener noreferrer" style={{
              color: 'var(--text-secondary)',
              transition: 'color 0.2s, transform 0.2s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem'
            }} className="hover-scale">
              <Linkedin size={28} />
              <span style={{ fontSize: '0.8rem' }}>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Footer Text */}
        <div style={{ textAlign: 'center', marginTop: '6rem', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          Designed & Built by Olayiwola Ajibode
        </div>
      </div>
    </section>
  );
};

export default Contact;
