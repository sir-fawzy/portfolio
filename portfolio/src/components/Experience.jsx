import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Professional <span>Experience</span></h2>
        
        <div className="glass-panel" style={{
          padding: '2.5rem',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
        }}>
          {/* Card Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={24} color="var(--accent-primary)" />
                Explore (SWE + TPM) Intern
              </h3>
              <div style={{ fontSize: '1.1rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>
                Microsoft Corporation
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', justifyContent: 'flex-end' }}>
                <Calendar size={16} /> May 2025 - Aug 2025
              </div>
              <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', justifyContent: 'flex-end' }}>
                <MapPin size={16} /> Atlanta, GA
              </div>
            </div>
          </div>

          {/* Key Achievements */}
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {[
              "Utilized C# to integrate and initialize a new client, contributing to a 98% reduction in machine recovery time for AI systems.",
              "Optimized a key hardware lifecycle process using C#, reducing latency by 60.2% and 40% across two stages, respectively.",
              "Designed and implemented a failover mechanism, improving service availability and system resilience.",
              "Implemented unit tests using a mock framework to ensure proper functionality of the system.",
              "Leveraged Kusto Query Language (KQL) to analyze latency metrics and validate performance improvements.",
              "Built an Azure DevOps dashboard to streamline project tracking and progress visibility."
            ].map((item, index) => (
              <li key={index} style={{
                position: 'relative',
                paddingLeft: '1.5rem',
                marginBottom: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6
              }}>
                <span style={{
                  position: 'absolute',
                  left: 0,
                  top: '10px',
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--accent-primary)',
                }}></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
