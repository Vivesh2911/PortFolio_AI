import React, { useState, useEffect } from 'react';
import './Hero.css';

const PHRASES = [
  'AIML Developer',
  'Full Stack Engineer',
  'Python Specialist',
  'Building SpecForge',
  'Open to Internships'
];

export default function Hero() {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx];
    const speed = deleting ? 48 : 88;
    const delay = !deleting && charIdx === phrase.length ? 1800 : speed;

    const t = setTimeout(() => {
      if (!deleting) {
        setText(phrase.slice(0, charIdx + 1));
        if (charIdx + 1 === phrase.length) setDeleting(true);
        else setCharIdx(c => c + 1);
      } else {
        setText(phrase.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx(i => (i + 1) % PHRASES.length);
          setCharIdx(0);
        } else setCharIdx(c => c - 1);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <section id="hero" className="section hero">
      <div className="hero-content">
        <div className="hero-tag">// AIML ENGINEER · FULL STACK DEV · 3RD YEAR</div>
        <h1 className="hero-name">
          <span className="name-solid">VIVESH</span>
          <span className="name-outline">RAJPUT</span>
        </h1>
        <div className="typewriter">
          <span className="tw-prefix">&gt;&nbsp;</span>
          <span className="tw-text">{text}</span>
          <span className="tw-cursor">█</span>
        </div>
        <p className="hero-bio">
          3rd year B.E. AIML student at Starex University building
          AI-powered products, full-stack applications, and intelligent
          systems that actually ship.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn-primary"
            onClick={e=>{e.preventDefault();document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>
            VIEW PROJECTS
          </a>
          <a href="#chatbot" className="btn-secondary"
            onClick={e=>{e.preventDefault();document.getElementById('chatbot')?.scrollIntoView({behavior:'smooth'})}}>
            TALK TO MY AI
          </a>
        </div>
        <div className="hero-stats">
          <div className="stat"><span className="sn">9+</span><span className="sl">PROJECTS</span></div>
          <div className="sdiv"/>
          <div className="stat"><span className="sn">4mo</span><span className="sl">EXPERIENCE</span></div>
          <div className="sdiv"/>
          <div className="stat"><span className="sn">2027</span><span className="sl">GRAD YEAR</span></div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="avatar-wrap">
          <div className="ring r1"/><div className="ring r2"/><div className="ring r3"/>
          <div className="avatar-core">VK</div>
          <div className="odot od1"/><div className="odot od2"/><div className="odot od3"/>
        </div>
      </div>

      <div className="scroll-hint">
        <span>SCROLL</span>
        <div className="scroll-line"/>
      </div>
    </section>
  );
}
