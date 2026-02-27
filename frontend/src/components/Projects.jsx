import React, { useState } from 'react';
import './Projects.css';

const PROJECTS = [
  { id:1, num:'01', title:'NEoWallet', tags:['ai','fullstack'], badges:[{l:'FULLSTACK',c:'fs'},{l:'AI',c:'ai'}],
    desc:'Next-gen digital wallet with secure authentication, real-time balance tracking, and payment flows.',
    stack:['React.js','FastAPI','Python','PostgreSQL'], link:'https://github.com/Vivesh2911' },
  { id:2, num:'02', title:'SpecForge', tags:['ai'], badges:[{l:'AI',c:'ai'},{l:'FEATURED',c:'hot'}],
    desc:'AI-powered technical spec generator. Paste a project idea — get full architecture docs using Grok API.',
    stack:['Python','Grok API','FastAPI','React'], link:'https://github.com/Vivesh2911' },
  { id:3, num:'03', title:'Enkrypt', tags:['fullstack'], badges:[{l:'SECURITY',c:'fs'}],
    desc:'Python cryptography toolkit implementing encryption algorithms, secure hashing, and data protection.',
    stack:['Python','Cryptography','Hashing'], link:'https://github.com/Vivesh2911' },
  { id:4, num:'04', title:'Movie Recommendation', tags:['ai','data'], badges:[{l:'ML',c:'ai'},{l:'DATA',c:'data'}],
    desc:'Content-based recommendation using cosine similarity on TMDB 5000 dataset.',
    stack:['Python','Pandas','Scikit-learn','NLP'], link:'https://github.com/Vivesh2911' },
  { id:5, num:'05', title:'Emotion Reflection Tool', tags:['ai','fullstack'], badges:[{l:'NLP',c:'ai'},{l:'FULLSTACK',c:'fs'}],
    desc:'NLP emotion analyzer detecting joy, sadness, anger, fear, surprise with personalized feedback.',
    stack:['React','TypeScript','Python','FastAPI'], link:'https://github.com/Vivesh2911' },
  { id:6, num:'06', title:'Library Management', tags:['fullstack','data'], badges:[{l:'FULLSTACK',c:'fs'},{l:'DATA',c:'data'}],
    desc:'Full-stack system with role-based access, book workflows, fines, and real-time status tracking.',
    stack:['Django','PostgreSQL','Tailwind','Python'], link:'https://github.com/Vivesh2911' },
];

const FILTERS = [
  { key:'all', label:'ALL' },
  { key:'ai', label:'AI/ML' },
  { key:'fullstack', label:'FULL STACK' },
  { key:'data', label:'DATA' },
];

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-num">03</span>
        <h2 className="section-title">PROJECTS<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <div className="proj-filters">
        {FILTERS.map(f => (
          <button key={f.key}
            className={`pf-btn ${filter===f.key?'active':''}`}
            onClick={() => setFilter(f.key)}>{f.label}</button>
        ))}
      </div>
      <div className="proj-grid">
        {visible.map(p => (
          <div key={p.id} className={`proj-card ${p.badges.find(b=>b.l==='FEATURED')?'featured':''}`}>
            <div className="pc-top">
              <span className="pc-num">{p.num}</span>
              <div className="pc-badges">
                {p.badges.map(b => <span key={b.l} className={`badge b-${b.c}`}>{b.l}</span>)}
              </div>
            </div>
            <h3 className="pc-title">{p.title}</h3>
            <p className="pc-desc">{p.desc}</p>
            <div className="pc-stack">
              {p.stack.map(s => <span key={s}>{s}</span>)}
            </div>
            <a href={p.link} target="_blank" rel="noreferrer" className="pc-link">↗ GitHub</a>
            <div className="pc-glow"/>
          </div>
        ))}
      </div>
    </section>
  );
}
