import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import './Chatbot.css';

const QUICK_QS = [
  'What are his top projects?',
  'What is his tech stack?',
  'Is he open to internships?',
  'Why should I hire Vivesh?',
  'Tell me about SpecForge',
  'How can I contact him?',
];

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role:'assistant', content:"Hey! I'm Vivesh's AI 🤖 Ask me about his projects like NEoWallet, SpecForge, or Enkrypt, his AIML skills, internship, or how to hire him." }
  ]);
  const [input, setInput]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [listening, setListening] = useState(false);
  const winRef   = useRef(null);
  const recRef   = useRef(null);
  const histRef  = useRef([]);

  useEffect(() => {
    if (winRef.current) winRef.current.scrollTop = winRef.current.scrollHeight;
  }, [messages]);

  const send = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { role:'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    histRef.current = [...histRef.current, userMsg];
    setLoading(true);

    // Add typing indicator
    setMessages(prev => [...prev, { role:'typing' }]);

    try {
      const res = await axios.post('/api/chat', { messages: histRef.current });
      const reply = { role:'assistant', content: res.data.reply };
      histRef.current = [...histRef.current, reply];
      setMessages(prev => [...prev.filter(m => m.role !== 'typing'), reply]);
    } catch (e) {
      const err = { role:'assistant', content:`⚠ Error: ${e.response?.data?.detail || 'Backend not reachable. Make sure FastAPI is running on port 8000.'}` };
      setMessages(prev => [...prev.filter(m => m.role !== 'typing'), err]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Voice input needs Chrome!'); return;
    }
    if (listening) { recRef.current?.stop(); return; }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    recRef.current = new SR(); recRef.current.lang = 'en-US';
    recRef.current.onstart  = () => setListening(true);
    recRef.current.onresult = e  => setInput(e.results[0][0].transcript);
    recRef.current.onend    = ()  => {
      setListening(false);
      if (recRef.current?._transcript) send(recRef.current._transcript);
    };
    recRef.current.start();
  };

  const time = () => new Date().toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit',hour12:false});

  return (
    <section id="chatbot" className="section">
      <div className="section-header">
        <span className="section-num">06</span>
        <h2 className="section-title">AI CHAT<span className="accent">.</span></h2>
        <div className="section-line"/>
      </div>
      <p className="chat-desc">Powered by Groq + Llama 3.3 via Python FastAPI — ask me anything</p>

      <div className="chat-container">
        <div className="chat-win" ref={winRef}>
          {messages.map((m, i) => (
            m.role === 'typing' ? (
              <div key={i} className="msg ai">
                <div className="avatar ai">AI</div>
                <div>
                  <div className="msg-meta">VIVESH.AI · {time()}</div>
                  <div className="bubble typing-bubble">
                    <span/><span/><span/>
                  </div>
                </div>
              </div>
            ) : (
              <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'ai'}`}>
                <div className={`avatar ${m.role === 'user' ? 'user' : 'ai'}`}>
                  {m.role === 'user' ? 'YOU' : 'AI'}
                </div>
                <div>
                  <div className="msg-meta">
                    {m.role === 'user' ? 'VISITOR' : 'VIVESH.AI'} · {time()}
                  </div>
                  <div className="bubble">{m.content}</div>
                </div>
              </div>
            )
          ))}
        </div>

        <div className="quick-qs">
          {QUICK_QS.map(q => (
            <button key={q} className="qq-btn" onClick={() => send(q)}>{q}</button>
          ))}
        </div>

        <div className="chat-input-row">
          <span className="prompt">&gt;_</span>
          <input
            className="chat-inp"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask anything about Vivesh..."
          />
          <button
            className={`voice-btn ${listening ? 'listening' : ''}`}
            onClick={toggleVoice} title="Voice input">🎤</button>
          <button
            className="send-btn"
            onClick={() => send()}
            disabled={loading}>SEND</button>
        </div>
      </div>
    </section>
  );
}
