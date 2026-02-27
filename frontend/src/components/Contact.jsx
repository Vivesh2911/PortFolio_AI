import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';

export default function Contact() {
  const [form, setForm]     = useState({ name:'', email:'', message:'' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      setIsError(true); setStatus('⚠ Please fill in all fields.'); return;
    }
    setLoading(true); setStatus(''); setIsError(false);
    try {
      const res = await axios.post('/api/contact', form);
      setStatus(`✓ ${res.data.message}`);
      setIsError(false);
      setForm({ name:'', email:'', message:'' });
    } catch (e) {
      setIsError(true);
      setStatus(`⚠ ${e.response?.data?.detail || 'Something went wrong. Try emailing directly!'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="section-header">
        <span className="section-num">07</span>
        <h2 className="section-title">CONTACT<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <h3 className="contact-heading">Let's build something together.</h3>
          <p>Open to internship opportunities, freelance projects, and collaborations. If you need an AIML + full-stack developer — let's talk.</p>
          <div className="contact-links">
            {[
              { icon:'📧', label:'EMAIL',    val:'vivesh2911@gmail.com',             href:'mailto:vivesh2911@gmail.com' },
              { icon:'📞', label:'PHONE',    val:'+91 9729457498',                   href:'tel:+919729457498' },
              { icon:'🔗', label:'LINKEDIN', val:'vivesh-rajput-408589290',          href:'https://www.linkedin.com/in/vivesh-rajput-408589290/' },
              { icon:'🐙', label:'GITHUB',   val:'github.com/Vivesh2911',            href:'https://github.com/Vivesh2911' },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="cl">
                <span className="cl-icon">{l.icon}</span>
                <div><span className="cl-label">{l.label}</span><span className="cl-val">{l.val}</span></div>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-form">
          <div className="cf-field">
            <label className="cf-label">NAME</label>
            <input className="cf-input" value={form.name}
              onChange={e => setForm({...form, name:e.target.value})} placeholder="Your name"/>
          </div>
          <div className="cf-field">
            <label className="cf-label">EMAIL</label>
            <input className="cf-input" type="email" value={form.email}
              onChange={e => setForm({...form, email:e.target.value})} placeholder="your@email.com"/>
          </div>
          <div className="cf-field">
            <label className="cf-label">MESSAGE</label>
            <textarea className="cf-input cf-textarea" value={form.message}
              onChange={e => setForm({...form, message:e.target.value})}
              placeholder="Tell me about the opportunity..."/>
          </div>
          <button className="cf-submit" onClick={submit} disabled={loading}>
            {loading ? 'SENDING...' : 'SEND MESSAGE →'}
          </button>
          {status && <p className={`cf-status ${isError ? 'error' : 'success'}`}>{status}</p>}
        </div>
      </div>
    </section>
  );
}
