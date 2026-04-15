import React from 'react';
import { Database, Layout, Lock, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout size={24} className="text-gradient" />,
      skills: ['React', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Tailwind', 'Responsive Design']
    },
    {
      title: 'Backend & APIs',
      icon: <Server size={24} className="text-gradient" />,
      skills: ['C#', 'Python (Flask)', 'PHP', 'RESTful APIs', 'System Architecture']
    },
    {
      title: 'Data & Cloud',
      icon: <Database size={24} className="text-gradient" />,
      skills: ['SQL', 'KQL (Kusto)', 'Azure', 'Data Manipulation', 'Machine Learning Basics']
    },
    {
      title: 'Security & Tools',
      icon: <Lock size={24} className="text-gradient" />,
      skills: ['Cybersecurity Principles', 'Git & GitHub', 'Azure DevOps', 'Unit Testing Structure', 'Agile/Scrum']
    }
  ];

  return (
    <section id="skills" style={{ background: 'var(--bg-primary)', position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Technical <span>Skills</span></h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-panel hover-scale" style={{
              padding: '2rem',
              borderTop: '3px solid var(--accent-primary)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>
                {category.icon}
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>{category.title}</h3>
              </div>
              
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {category.skills.map((skill, i) => (
                  <li key={i} style={{
                    marginBottom: '0.8rem',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.95rem'
                  }}>
                    <span style={{ color: 'var(--accent-secondary)' }}>▹</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
