import React from 'react';
import './Experience.css';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <span className="section-num">04</span>
        <h2 className="section-title">EXPERIENCE<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <div className="timeline">
        <div className="tl-item">
          <div className="tl-dot"/>
          <div className="tl-body">
            <div className="tl-top">
              <div>
                <h3 className="tl-role">Jr. Full Stack Developer Intern</h3>
                <p className="tl-company">Aquarian Immigration Services · Gurugram</p>
              </div>
              <span className="tl-date">Oct 2024 – Jan 2025</span>
            </div>
            <ul className="tl-pts">
              <li>Built React.js form handling module with real-time validation and automated email notifications on form submission</li>
              <li>Developed scalable REST APIs with JavaScript and React with clean component architecture</li>
              <li>Implemented Celery for asynchronous task management, improving overall system scalability</li>
              <li>Managed database migrations and built analytics dashboards for business insights</li>
            </ul>
            <div className="tl-stack">
              {['React.js','JavaScript','REST APIs','Celery','PostgreSQL'].map(s=><span key={s}>{s}</span>)}
            </div>
          </div>
        </div>

        <div className="tl-item">
          <div className="tl-dot tl-dot-edu"/>
          <div className="tl-body">
            <div className="tl-top">
              <div>
                <h3 className="tl-role">B.E. Computer Science — AIML Specialization</h3>
                <p className="tl-company">Starex University, Polaris School of Technology</p>
              </div>
              <span className="tl-date">Aug 2023 – Present</span>
            </div>
            <ul className="tl-pts">
              <li>Specialization in Artificial Intelligence & Machine Learning</li>
              <li>Building 9+ real-world projects spanning full-stack, AI/ML, data science, and security</li>
              <li>Earned Google Generative AI Certificate alongside academic coursework</li>
            </ul>
            <div className="tl-stack">
              {['AIML','Python','Deep Learning','Google Gen AI ✓'].map(s=><span key={s}>{s}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
