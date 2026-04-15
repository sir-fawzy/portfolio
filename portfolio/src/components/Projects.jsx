import React from 'react';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Learning Path System',
      date: 'Spring 2025',
      description: 'A web application aimed at enhancing student learning through personalized study assistance and assessments. Employs multi-role user interfaces with robust CRUD functionalities.',
      features: [
        'Multi-role UI with backend built on PHP and SQL',
        'Automated and instructor-driven grading modules',
        'Planned integration of ML & AI for adaptive learning'
      ],
      tech: ['PHP', 'SQL', 'HTML/CSS', 'JavaScript', 'XAMPP'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Read Aloud Program',
      date: 'Winter 2023',
      description: 'A Python-based web application that reads research papers aloud. It improves listening fluency by intuitively replacing inline citations with reference alerts.',
      features: [
        'Utilized Flask for file uploading and processing',
        'Employed gTTS to convert extracted PDF text to speech',
        'Managed and manipulated extracted data using CSVs'
      ],
      tech: ['Python', 'Flask', 'gTTS', 'PDF Processing'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Featured <span>Projects</span></h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '2rem'
        }}>
          {projects.map((project, index) => (
            <div key={index} className="glass-panel hover-scale" style={{
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              transition: 'all 0.3s ease',
            }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <FolderGit2 size={36} color="var(--accent-primary)" />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} style={{ color: 'var(--text-secondary)' }}><Github size={20} /></a>
                  <a href={project.demo} style={{ color: 'var(--text-secondary)' }}><ExternalLink size={20} /></a>
                </div>
              </div>

              {/* Title & Description */}
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--accent-secondary)', marginBottom: '1rem' }}>{project.date}</p>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>
                {project.description}
              </p>

              {/* Feature List */}
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                {project.features.map((feature, i) => (
                  <li key={i} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <span style={{ color: 'var(--accent-primary)' }}>▹</span> {feature}
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
                {project.tech.map((tech, i) => (
                  <span key={i} style={{
                    fontSize: '0.8rem',
                    padding: '0.25rem 0.75rem',
                    background: 'rgba(14, 165, 233, 0.1)',
                    color: 'var(--accent-secondary)',
                    borderRadius: '16px',
                    border: '1px solid rgba(14, 165, 233, 0.2)'
                  }}>
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
