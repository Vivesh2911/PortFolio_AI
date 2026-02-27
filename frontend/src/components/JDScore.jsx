import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './JDScore.css';

export default function JDScore() {
  const [jd, setJd]           = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState('');
  const [displayScore, setDisplayScore] = useState(0);
  const circleRef = useRef(null);

  const CIRCUMFERENCE = 327;

  useEffect(() => {
    if (result) {
      let curr = 0;
      const target = result.score;
      const timer = setInterval(() => {
        curr = Math.min(curr + 2, target);
        setDisplayScore(curr);
        if (circleRef.current) {
          circleRef.current.style.strokeDashoffset =
            CIRCUMFERENCE - (curr / 100) * CIRCUMFERENCE;
        }
        if (curr >= target) clearInterval(timer);
      }, 20);
      return () => clearInterval(timer);
    }
  }, [result]);

  const analyze = async () => {
    if (!jd.trim() || jd.trim().length < 30) {
      setError('Please paste a complete job description (at least 30 characters).'); return;
    }
    setLoading(true); setError(''); setResult(null); setDisplayScore(0);
    try {
      const res = await axios.post('/api/jd-score', { job_description: jd });
      setResult(res.data);
    } catch (e) {
      setError(e.response?.data?.detail || 'Something went wrong. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const verdictColor = v => ({ 'STRONG FIT':'#00ff88','GOOD FIT':'#00f5ff','PARTIAL FIT':'#ffee00','WEAK FIT':'#ff6600' }[v] || '#00f5ff');
  const scoreColor = s => s >= 75 ? '#00ff88' : s >= 50 ? '#00f5ff' : '#ff6600';

  return (
    <section id="jdscore" className="section">
      <div className="section-header">
        <span className="section-num">05</span>
        <h2 className="section-title">JD FIT SCORE<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <p className="jd-desc">Paste any job description — AI scores how well Vivesh matches it</p>

      <div className="jd-layout">
        <div className="jd-left">
          <div className="jd-label">// PASTE JOB DESCRIPTION</div>
          <textarea
            className="jd-textarea"
            value={jd}
            onChange={e => setJd(e.target.value)}
            placeholder="We are looking for a Python developer with experience in machine learning, REST APIs, React..."/>
          {error && <p className="jd-error">⚠ {error}</p>}
          <button className="jd-btn" onClick={analyze} disabled={loading}>
            {loading ? 'ANALYZING...' : 'ANALYZE FIT →'}
          </button>
        </div>

        <div className="jd-right">
          {!result && !loading && (
            <div className="jd-placeholder">
              <div className="jp-ring"/>
              <p>Analysis results will appear here</p>
            </div>
          )}
          {loading && (
            <div className="jd-loading">
              <div className="jd-spinner"/>
              <p>AI is analyzing the match...</p>
            </div>
          )}
          {result && (
            <div className="jd-result">
              <div className="score-ring-wrap">
                <svg viewBox="0 0 120 120" className="score-svg">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(0,245,255,0.08)" strokeWidth="8"/>
                  <circle cx="60" cy="60" r="52" fill="none"
                    stroke={scoreColor(result.score)} strokeWidth="8"
                    strokeDasharray={CIRCUMFERENCE} strokeDashoffset={CIRCUMFERENCE}
                    strokeLinecap="round" transform="rotate(-90 60 60)"
                    ref={circleRef} style={{transition:'none'}}/>
                </svg>
                <div className="score-text">
                  <span className="score-num" style={{color: scoreColor(result.score)}}>{displayScore}</span>
                  <span className="score-pct">%</span>
                </div>
              </div>

              <div className="verdict" style={{color: verdictColor(result.verdict), borderColor: verdictColor(result.verdict)}}>
                {result.verdict}
              </div>

              <p className="result-summary">{result.summary}</p>

              {result.matched_skills?.length > 0 && (
                <div className="result-skills">
                  <div className="rs-label" style={{color:'#00ff88'}}>✓ MATCHED</div>
                  <div className="rs-tags">
                    {result.matched_skills.map(s => <span key={s} className="rs-tag rs-match">{s}</span>)}
                  </div>
                </div>
              )}
              {result.missing_skills?.length > 0 && (
                <div className="result-skills">
                  <div className="rs-label" style={{color:'#ff6600'}}>✗ GAPS</div>
                  <div className="rs-tags">
                    {result.missing_skills.map(s => <span key={s} className="rs-tag rs-gap">{s}</span>)}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
