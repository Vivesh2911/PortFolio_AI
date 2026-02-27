import React, { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const SECTIONS = ['hero','about','skills','projects','experience','jdscore','chatbot','contact'];
const VOICE_MAP = {
  hero:       ['home','top','start'],
  about:      ['about','who','info'],
  skills:     ['skill','tech','technology'],
  projects:   ['project','work','build','portfolio'],
  experience: ['experience','internship','job'],
  jdscore:    ['score','fit','match','jd','job description'],
  chatbot:    ['chat','ai','talk','ask','assistant'],
  contact:    ['contact','hire','email','reach'],
};

export default function Navbar() {
  const [active, setActive]       = useState('hero');
  const [menuOpen, setMenuOpen]   = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState('LISTENING...');
  const recRef = useRef(null);
  const activeRef = useRef(false);

  // Track active section on scroll
  useEffect(() => {
    const onScroll = () => {
      let curr = 'hero';
      SECTIONS.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) curr = id;
      });
      setActive(curr);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  // Voice nav
  const startVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice recognition needs Chrome browser!'); return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recRef.current = new SR();
    recRef.current.lang = 'en-US';
    recRef.current.continuous = false;
    recRef.current.onresult = (e) => {
      const cmd = e.results[0][0].transcript.toLowerCase();
      setVoiceStatus(`HEARD: "${cmd}"`);
      for (const [section, words] of Object.entries(VOICE_MAP)) {
        if (words.some(w => cmd.includes(w))) {
          scrollTo(section);
          break;
        }
      }
      setTimeout(stopVoice, 900);
    };
    recRef.current.onerror = stopVoice;
    recRef.current.onend = () => { if (activeRef.current) recRef.current.start(); };
    activeRef.current = true;
    recRef.current.start();
    setVoiceOpen(true);
    setVoiceStatus('LISTENING...');
  };

  const stopVoice = () => {
    activeRef.current = false;
    if (recRef.current) { recRef.current.onend = null; recRef.current.stop(); }
    setVoiceOpen(false);
    setVoiceStatus('LISTENING...');
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo" onClick={() => scrollTo('hero')}>
          <span className="bracket">[</span>VK<span className="bracket">]</span>
        </div>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {[['hero','HOME'],['about','ABOUT'],['skills','SKILLS'],['projects','PROJECTS'],
            ['experience','EXP'],['jdscore','JD SCORE'],['chatbot','AI CHAT'],['contact','CONTACT']
          ].map(([id,label]) => (
            <button key={id}
              className={`nav-link ${active===id ? 'active':''} ${id==='chatbot'?'nav-ai':''}`}
              onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
        <button className="voice-nav-btn" onClick={startVoice}>🎤 VOICE</button>
        <button className={`hamburger ${menuOpen ? 'open':''}`} onClick={() => setMenuOpen(!menuOpen)}>
          <span/><span/><span/>
        </button>
      </nav>

      {/* Voice Overlay */}
      {voiceOpen && (
        <div className="voice-overlay">
          <div className="voice-modal">
            <div className="voice-ring"><div className="voice-ring-inner"/></div>
            <p className="voice-status">{voiceStatus}</p>
            <p className="voice-hint">Say: "Go to projects" · "Show skills" · "Open chatbot"</p>
            <button className="voice-stop" onClick={stopVoice}>■ STOP</button>
          </div>
        </div>
      )}
    </>
  );
}
