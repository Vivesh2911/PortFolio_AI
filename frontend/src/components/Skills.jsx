import React, { useEffect, useRef } from 'react';
import './Skills.css';

const SKILLS = [
  { name:'Python',       pct:90, color:'#00f5ff' },
  { name:'React.js',     pct:78, color:'#ff00ff' },
  { name:'Django/FastAPI', pct:82, color:'#00ff88' },
  { name:'JavaScript',   pct:75, color:'#ffee00' },
  { name:'Pandas/NumPy', pct:88, color:'#00f5ff' },
  { name:'Scikit-learn', pct:72, color:'#ffee00' },
  { name:'NLP/LLM APIs', pct:80, color:'#ff00ff' },
  { name:'PostgreSQL',   pct:80, color:'#ff6600' },
  { name:'MongoDB',      pct:72, color:'#00ff88' },
  { name:'Git/GitHub',   pct:88, color:'#00f5ff' },
  { name:'Docker',       pct:60, color:'#00f5ff' },
  { name:'Power BI',     pct:70, color:'#ff00ff' },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const barsRef = useRef([]);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        barsRef.current.forEach((bar, i) => {
          if (bar) setTimeout(() => { bar.style.width = SKILLS[i].pct + '%'; }, i * 60);
        });
      }
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section" ref={sectionRef}>
      <div className="section-header">
        <span className="section-num">02</span>
        <h2 className="section-title">SKILLS<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <div className="skills-grid">
        {SKILLS.map((s, i) => (
          <div key={s.name} className="skill-row">
            <div className="skill-info">
              <span className="skill-name">{s.name}</span>
              <span className="skill-pct">{s.pct}%</span>
            </div>
            <div className="skill-track">
              <div
                className="skill-fill"
                ref={el => barsRef.current[i] = el}
                style={{ '--fill-color': s.color }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="tech-badges">
        {['Python','FastAPI','Django','React.js','PostgreSQL','MongoDB','Redis','Docker',
          'Scikit-learn','Pandas','NumPy','Matplotlib','Power BI','Git','Celery','JWT','NLP','Grok API'
        ].map(t => <span key={t} className="tech-badge">{t}</span>)}
      </div>
    </section>
  );
}
