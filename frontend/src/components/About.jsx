// About.jsx
import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section-header">
        <span className="section-num">01</span>
        <h2 className="section-title">ABOUT<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <div className="about-grid">
        <div className="about-text">
          <p className="about-intro">Hey, I'm Vivesh — an AIML developer who loves building things at the intersection of intelligence and usability.</p>
          <p>Currently in my 3rd year at <span className="hl">Starex University, Polaris School of Technology</span> in Gurugram, specializing in Artificial Intelligence & Machine Learning.</p>
          <p>I did my internship at <span className="hl">Aquarian Immigration Services</span> as a Jr. Full Stack Developer, building production React components and REST APIs used by real clients.</p>
          <p>I hold a <span className="hl">Google Generative AI Certificate</span> and am actively building projects that blend full-stack engineering with AI capabilities.</p>
          <div className="about-tags">
            {['Machine Learning','Full Stack','Python','React','Data Science','FastAPI','NLP','Open to Internship'].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
        <div className="info-cards">
          {[
            { icon:'🎓', label:'EDUCATION', val:'B.E. CS (AIML)', sub:'Starex University · 2023–2027' },
            { icon:'📍', label:'LOCATION',  val:'Gurugram', sub:'Haryana, India' },
            { icon:'🏆', label:'CERTIFICATE', val:'Google Gen AI', sub:'Generative AI Certificate' },
            { icon:'🚀', label:'STATUS', val:'Available', sub:'Open to Internships' },
          ].map(c => (
            <div key={c.label} className="info-card">
              <div className="ic-icon">{c.icon}</div>
              <div className="ic-label">{c.label}</div>
              <div className="ic-val">{c.val}</div>
              <div className="ic-sub">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
