// ═══════════════════════════════════════════════════
//  VIVESH PORTFOLIO — app.js
// ═══════════════════════════════════════════════════

const GROQ_API_KEY = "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";
const GROQ_MODEL   = "llama-3.3-70b-versatile";

const VIVESH_CONTEXT = `
You are VIVESH.AI — the personal AI assistant embedded in Vivesh Kumar Rajput's portfolio.
Speak confidently and naturally. Be concise (3-6 sentences unless detail is asked).
You can speak as Vivesh in first person OR about him in third person based on context.
Tone: sharp, professional, slightly futuristic. Use emojis sparingly.

== PERSONAL ==
Name: Vivesh Kumar Rajput
Email: vivesh2911@gmail.com | Phone: +91 9729457498
Location: Gurugram, Haryana, India
LinkedIn: linkedin.com/in/vivesh-rajput-408589290
GitHub: github.com/Vivesh2911
Status: Actively open to internships and collaborations

== EDUCATION ==
B.E. Computer Science — AIML Specialization
Starex University, Polaris School of Technology, Gurugram
Aug 2023 – Aug 2027 (Currently 3rd Year)

== PROJECTS ==
1. NEoWallet — Next-gen digital wallet. React.js + Python/FastAPI backend. Secure auth, real-time balance, payments.
2. SpecForge — AI-powered spec/doc generator using Grok API + Python. Auto-generates technical specs from project ideas.
3. Enkrypt — Python cryptography toolkit. Multiple encryption algorithms, hashing, data security workflows.
4. Movie Recommendation System — Content-based ML engine. TMDB 5000 dataset, cosine similarity, Pandas + Scikit-learn.
5. Library Management System — Full-stack Django + PostgreSQL. Role-based access, book workflows, fines, search.
6. Weather Detection App — Python CLI + OpenWeatherMap API. Multi-city comparison, Matplotlib charts.
7. Emotion Reflection Tool — NLP emotion analyzer. React + TypeScript + Python + FastAPI. Detects 5 emotions.
8. SQRFT — Real estate platform. React + PostgreSQL. Centralized auth, property listings.
9. Employee Eyes — Employee management. Java + MongoDB + MySQL. AI chatbot, OTP auth, live tracking.

== INTERNSHIP ==
Aquarian Immigration Services, Gurugram
Jr. Full Stack Developer | Oct 2024 – Jan 2025
Built React forms, REST APIs, Celery async tasks, data migrations, analytics dashboards.

== TECH SKILLS ==
Languages: Python, JavaScript, Java, HTML/CSS, SQL
Frameworks: Django, FastAPI, React.js, Spring Boot, Django REST Framework
Databases: PostgreSQL, MongoDB, MySQL, Redis
AI/ML: NLP, cosine similarity, Grok API, Scikit-learn, TensorFlow (basic), Pandas, NumPy
Tools: Git, GitHub, Docker, VS Code, PyCharm, Jupyter, Power BI

== CERTIFICATIONS ==
Google Generative AI Certificate

== WHY HIRE ==
3rd year with real internship experience. Full-stack + AIML combo. 9+ diverse projects. Uses cutting-edge tools.
Fast learner, team player, open to challenging work. Available immediately for internship.

Keep answers concise and focused. End with a helpful follow-up suggestion when relevant.
`;

// ─── CURSOR ───────────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const trail  = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px'; cursor.style.top = my + 'px';
});

function animateTrail() {
  tx += (mx - tx) * 0.12; ty += (my - ty) * 0.12;
  trail.style.left = tx + 'px'; trail.style.top = ty + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

// ─── PARTICLES ────────────────────────────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.3;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.alpha = Math.random() * 0.4 + 0.1;
    this.color = Math.random() > 0.6 ? '0,245,255' : Math.random() > 0.5 ? '255,0,255' : '0,255,136';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

// Draw connections between close particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${0.06 * (1 - dist/100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── NAVBAR ───────────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));

// Active nav on scroll
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.section === current);
  });
});

// ─── TYPEWRITER ───────────────────────────────────────────────────────────
const phrases = [
  'AIML Developer',
  'Full Stack Engineer',
  'Python Specialist',
  'Building NEoWallet',
  'Open to Internships'
];
let pi = 0, ci = 0, deleting = false;
const twEl = document.getElementById('typewriterText');

function typewrite() {
  const phrase = phrases[pi];
  if (!deleting) {
    twEl.textContent = phrase.slice(0, ++ci);
    if (ci === phrase.length) { deleting = true; setTimeout(typewrite, 1800); return; }
  } else {
    twEl.textContent = phrase.slice(0, --ci);
    if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  }
  setTimeout(typewrite, deleting ? 50 : 90);
}
typewrite();

// ─── FADE IN OBSERVER ─────────────────────────────────────────────────────
const fadeEls = document.querySelectorAll('.section-header, .project-card, .info-card, .timeline-item, .contact-link');
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// ─── SKILL BARS ANIMATE ───────────────────────────────────────────────────
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.sbar-fill').forEach(b => {
        b.style.width = b.dataset.w + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-category').forEach(c => barObserver.observe(c));

// ─── SKILL GRAPH ──────────────────────────────────────────────────────────
const sgCanvas = document.getElementById('skillGraph');
const sgCtx    = sgCanvas.getContext('2d');
const tooltip  = document.getElementById('skillTooltip');

const skillNodes = [
  { id: 'Python',      x: 0.5,  y: 0.5,  r: 32, color: '#00f5ff', desc: 'Primary language — Django, FastAPI, ML scripts, data pipelines' },
  { id: 'React',       x: 0.15, y: 0.25, r: 24, color: '#ff00ff', desc: 'Frontend framework — portfolio, NEoWallet, Emotion Tool' },
  { id: 'Django',      x: 0.3,  y: 0.75, r: 22, color: '#00ff88', desc: 'Web framework — Library System, REST APIs, auth' },
  { id: 'FastAPI',     x: 0.7,  y: 0.75, r: 22, color: '#00ff88', desc: 'Async Python API — SpecForge, Emotion Tool backend' },
  { id: 'Pandas',      x: 0.82, y: 0.3,  r: 20, color: '#00f5ff', desc: 'Data manipulation — Movie Reco, Weather App' },
  { id: 'Scikit-learn',x: 0.85, y: 0.6,  r: 18, color: '#ffee00', desc: 'ML library — cosine similarity, recommendation engine' },
  { id: 'PostgreSQL',  x: 0.18, y: 0.65, r: 20, color: '#ff6600', desc: 'Primary database — Library Mgmt, NEoWallet, SQRFT' },
  { id: 'MongoDB',     x: 0.12, y: 0.45, r: 16, color: '#00ff88', desc: 'NoSQL DB — Employee Eyes project' },
  { id: 'Grok API',    x: 0.65, y: 0.2,  r: 22, color: '#ff00ff', desc: 'LLM API — powering SpecForge AI doc generation' },
  { id: 'Docker',      x: 0.4,  y: 0.2,  r: 16, color: '#00f5ff', desc: 'Containerization — deployment, dev environments' },
  { id: 'JavaScript',  x: 0.25, y: 0.35, r: 18, color: '#ffee00', desc: 'Frontend/backend — React components, REST integration' },
  { id: 'NLP',         x: 0.72, y: 0.45, r: 20, color: '#ff00ff', desc: 'Natural Language Processing — Emotion Tool, text analysis' },
];

const skillEdges = [
  ['Python','Django'],['Python','FastAPI'],['Python','Pandas'],['Python','Scikit-learn'],
  ['Python','NLP'],['Python','Grok API'],['React','JavaScript'],['React','FastAPI'],
  ['Django','PostgreSQL'],['FastAPI','PostgreSQL'],['Pandas','Scikit-learn'],
  ['NLP','Grok API'],['MongoDB','JavaScript'],['Docker','Python'],['Docker','Django'],
];

let hoveredNode = null;
let sgAnimFrame = 0;

function drawSkillGraph() {
  const W = sgCanvas.width, H = sgCanvas.height;
  sgCtx.clearRect(0, 0, W, H);
  sgAnimFrame++;

  // Draw edges
  skillEdges.forEach(([a, b]) => {
    const na = skillNodes.find(n => n.id === a);
    const nb = skillNodes.find(n => n.id === b);
    if (!na || !nb) return;
    const ax = na.x * W, ay = na.y * H;
    const bx = nb.x * W, by = nb.y * H;
    sgCtx.beginPath();
    sgCtx.moveTo(ax, ay); sgCtx.lineTo(bx, by);
    const isHovered = hoveredNode === na.id || hoveredNode === nb.id;
    sgCtx.strokeStyle = isHovered ? 'rgba(0,245,255,0.5)' : 'rgba(0,245,255,0.1)';
    sgCtx.lineWidth = isHovered ? 1.5 : 0.7;
    sgCtx.stroke();
  });

  // Draw nodes
  skillNodes.forEach(node => {
    const x = node.x * W, y = node.y * H;
    const isHovered = hoveredNode === node.id;
    const pulse = Math.sin(sgAnimFrame * 0.03 + node.x * 5) * 3;

    // Glow
    const grd = sgCtx.createRadialGradient(x, y, 0, x, y, node.r + 20 + (isHovered ? 10 : 0));
    grd.addColorStop(0, node.color.replace(')', ',0.3)').replace('rgb', 'rgba'));
    grd.addColorStop(1, 'transparent');
    sgCtx.beginPath();
    sgCtx.arc(x, y, node.r + 20, 0, Math.PI * 2);
    sgCtx.fillStyle = grd; sgCtx.fill();

    // Node circle
    sgCtx.beginPath();
    sgCtx.arc(x, y, node.r + (isHovered ? pulse + 4 : 0), 0, Math.PI * 2);
    sgCtx.fillStyle = `rgba(5,15,26,${isHovered ? 0.95 : 0.85})`;
    sgCtx.strokeStyle = isHovered ? '#fff' : node.color;
    sgCtx.lineWidth = isHovered ? 2 : 1.2;
    sgCtx.fill(); sgCtx.stroke();

    // Label
    sgCtx.fillStyle = isHovered ? '#fff' : node.color;
    sgCtx.font = `${isHovered ? 'bold ' : ''}${Math.max(9, node.r * 0.45)}px "Share Tech Mono"`;
    sgCtx.textAlign = 'center'; sgCtx.textBaseline = 'middle';
    sgCtx.fillText(node.id.length > 9 ? node.id.slice(0,8) + '…' : node.id, x, y);
  });

  requestAnimationFrame(drawSkillGraph);
}
drawSkillGraph();

sgCanvas.addEventListener('mousemove', e => {
  const rect = sgCanvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (sgCanvas.width / rect.width);
  const my = (e.clientY - rect.top) * (sgCanvas.height / rect.height);
  let found = null;
  skillNodes.forEach(n => {
    const dx = mx - n.x * sgCanvas.width;
    const dy = my - n.y * sgCanvas.height;
    if (Math.sqrt(dx*dx + dy*dy) < n.r + 8) found = n;
  });
  hoveredNode = found ? found.id : null;
  if (found) {
    tooltip.style.display = 'block';
    tooltip.style.left = (e.clientX + 16) + 'px';
    tooltip.style.top  = (e.clientY - 10) + 'px';
    tooltip.innerHTML = `<strong style="color:#00f5ff">${found.id}</strong><br/>${found.desc}`;
  } else {
    tooltip.style.display = 'none';
  }
});
sgCanvas.addEventListener('mouseleave', () => { tooltip.style.display = 'none'; hoveredNode = null; });

// ─── PROJECT FILTER ───────────────────────────────────────────────────────
document.querySelectorAll('.pf-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const tags = card.dataset.tags || '';
      const show = filter === 'all' || tags.includes(filter);
      card.style.display = show ? 'block' : 'none';
      if (show) card.style.animation = 'fadeUp 0.3s ease-out';
    });
  });
});

// ─── VOICE NAVIGATION ─────────────────────────────────────────────────────
let voiceNavRec = null;
let voiceNavActive = false;

function startVoiceNav() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    alert('Voice recognition not supported. Use Chrome!'); return;
  }
  const overlay = document.getElementById('voiceOverlay');
  overlay.classList.add('show');
  document.getElementById('voiceNavBtn').classList.add('active');
  voiceNavActive = true;

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  voiceNavRec = new SR();
  voiceNavRec.lang = 'en-US'; voiceNavRec.continuous = false;
  voiceNavRec.interimResults = false;

  voiceNavRec.onresult = (e) => {
    const cmd = e.results[0][0].transcript.toLowerCase().trim();
    document.getElementById('voiceStatus').textContent = `HEARD: "${cmd}"`;
    handleVoiceCommand(cmd);
    setTimeout(stopVoiceNav, 1000);
  };
  voiceNavRec.onerror = () => stopVoiceNav();
  voiceNavRec.onend = () => { if (voiceNavActive) voiceNavRec.start(); };
  voiceNavRec.start();
}

function stopVoiceNav() {
  voiceNavActive = false;
  if (voiceNavRec) { voiceNavRec.onend = null; voiceNavRec.stop(); }
  document.getElementById('voiceOverlay').classList.remove('show');
  document.getElementById('voiceNavBtn').classList.remove('active');
  document.getElementById('voiceStatus').textContent = 'LISTENING...';
}

function handleVoiceCommand(cmd) {
  const map = {
    home:       ['home', 'top', 'start'],
    about:      ['about', 'who', 'info'],
    skills:     ['skills', 'skill', 'tech', 'technologies'],
    projects:   ['project', 'work', 'portfolio', 'build'],
    experience: ['experience', 'internship', 'job', 'work'],
    jdscore:    ['score', 'job', 'fit', 'match', 'jd'],
    chatbot:    ['chat', 'ai', 'talk', 'ask', 'assistant'],
    contact:    ['contact', 'hire', 'email', 'reach'],
  };
  for (const [id, keywords] of Object.entries(map)) {
    if (keywords.some(k => cmd.includes(k))) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
  }
}

document.getElementById('voiceNavBtn').addEventListener('click', startVoiceNav);

// ─── AI CHATBOT ───────────────────────────────────────────────────────────
const chatHistory = [];
let chatLoading = false;
let chatVoiceRec = null;
let chatVoiceActive = false;

function addChatMsg(role, text) {
  const win = document.getElementById('chatWindow');
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  const time = new Date().toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12: false });
  div.innerHTML = `
    <div class="avatar ${role}">${role==='ai'?'AI':'YOU'}</div>
    <div>
      <div class="msg-meta">${role==='ai'?'VIVESH.AI':'VISITOR'} · ${time}</div>
      <div class="bubble">${text.replace(/\n/g,'<br/>')}</div>
    </div>`;
  win.appendChild(div);
  win.scrollTop = win.scrollHeight;
  if (role === 'user') chatHistory.push({ role: 'user', content: text });
}

function showTyping() {
  const win = document.getElementById('chatWindow');
  const div = document.createElement('div');
  div.className = 'msg ai'; div.id = 'typing';
  div.innerHTML = `<div class="avatar ai">AI</div><div class="typing-dots"><span></span><span></span><span></span></div>`;
  win.appendChild(div); win.scrollTop = win.scrollHeight;
}
function hideTyping() { document.getElementById('typing')?.remove(); }

async function sendChat() {
  if (chatLoading) return;
  const inp = document.getElementById('chatInput');
  const text = inp.value.trim();
  if (!text) return;
  inp.value = '';
  addChatMsg('user', text);
  chatLoading = true;
  document.getElementById('chatSendBtn').disabled = true;
  showTyping();

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        max_tokens: 500,
        temperature: 0.7,
        messages: [
          { role: 'system', content: VIVESH_CONTEXT },
          ...chatHistory.slice(-10)
        ]
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const reply = data.choices[0].message.content;
    hideTyping();
    addChatMsg('ai', reply);
    chatHistory.push({ role: 'assistant', content: reply });
  } catch (err) {
    hideTyping();
    addChatMsg('ai', `⚠ Error: ${err.message}. Please try again.`);
  } finally {
    chatLoading = false;
    document.getElementById('chatSendBtn').disabled = false;
  }
}

function quickAsk(q) {
  document.getElementById('chatInput').value = q;
  sendChat();
}

function toggleChatVoice() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    addChatMsg('ai', 'Voice not supported in your browser. Try Chrome!'); return;
  }
  if (chatVoiceActive) { chatVoiceRec?.stop(); return; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  chatVoiceRec = new SR(); chatVoiceRec.lang = 'en-US';
  chatVoiceRec.onstart = () => { chatVoiceActive = true; document.getElementById('chatVoiceBtn').classList.add('listening'); document.getElementById('chatInput').placeholder = '🎤 Listening...'; };
  chatVoiceRec.onresult = e => { document.getElementById('chatInput').value = e.results[0][0].transcript; };
  chatVoiceRec.onend = () => { chatVoiceActive = false; document.getElementById('chatVoiceBtn').classList.remove('listening'); document.getElementById('chatInput').placeholder = 'Ask anything about Vivesh...'; if (document.getElementById('chatInput').value.trim()) sendChat(); };
  chatVoiceRec.start();
}

// ─── JD FIT SCORE ─────────────────────────────────────────────────────────
async function analyzeJD() {
  const jdText = document.getElementById('jdInput').value.trim();
  if (!jdText || jdText.length < 30) { alert('Please paste a job description first!'); return; }

  const btn = document.getElementById('jdBtnText');
  btn.textContent = 'ANALYZING...';
  document.querySelector('.jd-btn').disabled = true;

  const prompt = `You are analyzing how well Vivesh Kumar Rajput matches a job description.

Vivesh's profile:
- 3rd year B.E. AIML student, Starex University, Gurugram
- Skills: Python, JavaScript, React.js, Django, FastAPI, PostgreSQL, MongoDB, Pandas, NumPy, Scikit-learn, NLP, Grok API, Docker, Git, Power BI
- Experience: Jr. Full Stack Developer intern (Oct 2024–Jan 2025, Aquarian Immigration)
- Projects: NEoWallet (React+FastAPI), SpecForge (AI+Grok), Enkrypt (Python crypto), Movie Recommendation (ML), Library System (Django), Emotion Tool (NLP), etc.
- Certifications: Google Generative AI
- Available for internship immediately

Job Description:
${jdText}

Respond ONLY with valid JSON (no markdown, no explanation):
{
  "score": <number 0-100>,
  "matched_skills": ["skill1", "skill2", ...],
  "missing_skills": ["skill1", "skill2", ...],
  "summary": "<2-3 sentence honest assessment>",
  "verdict": "<STRONG FIT | GOOD FIT | PARTIAL FIT | WEAK FIT>"
}`;

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${GROQ_API_KEY}` },
      body: JSON.stringify({
        model: GROQ_MODEL, max_tokens: 400, temperature: 0.3,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await res.json();
    let raw = data.choices[0].message.content.trim();
    raw = raw.replace(/```json|```/g, '').trim();
    const result = JSON.parse(raw);

    const score = Math.min(100, Math.max(0, result.score));
    document.getElementById('jdResult').style.display = 'flex';

    // Animate score ring
    let current = 0;
    const target = score;
    const circumference = 327;
    const scoreEl = document.getElementById('scoreNum');
    const circleEl = document.getElementById('scoreCircle');

    const anim = setInterval(() => {
      current = Math.min(current + 2, target);
      scoreEl.textContent = current;
      const offset = circumference - (current / 100) * circumference;
      circleEl.style.strokeDashoffset = offset;
      if (current >= target) clearInterval(anim);
    }, 20);

    // Color based on score
    const scoreColor = score >= 75 ? '#00ff88' : score >= 50 ? '#00f5ff' : '#ff6600';
    document.querySelector('#scoreGrad stop:first-child').setAttribute('stop-color', scoreColor);
    scoreEl.style.color = scoreColor;

    // Verdict colors
    const verdictColors = { 'STRONG FIT': '#00ff88', 'GOOD FIT': '#00f5ff', 'PARTIAL FIT': '#ffee00', 'WEAK FIT': '#ff6600' };
    const vc = verdictColors[result.verdict] || '#00f5ff';

    document.getElementById('jdAnalysis').innerHTML = `
      <div style="font-family:var(--font-mono);font-size:0.7rem;letter-spacing:0.1em;color:${vc};margin-bottom:12px;padding:6px 12px;border:1px solid ${vc};border-radius:2px;display:inline-block">${result.verdict}</div>
      <p style="margin-bottom:14px;line-height:1.7">${result.summary}</p>
      <div style="margin-bottom:12px">
        <div style="font-family:var(--font-mono);font-size:0.62rem;color:#00ff88;letter-spacing:0.1em;margin-bottom:6px">✓ MATCHED SKILLS</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${(result.matched_skills||[]).map(s=>`<span style="font-family:var(--font-mono);font-size:0.62rem;padding:3px 8px;background:rgba(0,255,136,0.08);border:1px solid rgba(0,255,136,0.25);border-radius:2px;color:#00ff88">${s}</span>`).join('')}</div>
      </div>
      ${result.missing_skills?.length ? `<div>
        <div style="font-family:var(--font-mono);font-size:0.62rem;color:#ff6600;letter-spacing:0.1em;margin-bottom:6px">✗ GAPS TO FILL</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${result.missing_skills.map(s=>`<span style="font-family:var(--font-mono);font-size:0.62rem;padding:3px 8px;background:rgba(255,102,0,0.08);border:1px solid rgba(255,102,0,0.25);border-radius:2px;color:#ff8040">${s}</span>`).join('')}</div>
      </div>` : ''}`;

  } catch (err) {
    document.getElementById('jdAnalysis').innerHTML = `<p style="color:#ff4444">⚠ Error analyzing JD: ${err.message}. Please try again.</p>`;
    document.getElementById('jdResult').style.display = 'flex';
  } finally {
    btn.textContent = 'ANALYZE FIT →';
    document.querySelector('.jd-btn').disabled = false;
  }
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────
function submitContact() {
  const name  = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg   = document.getElementById('cfMsg').value.trim();
  const note  = document.getElementById('cfNote');

  if (!name || !email || !msg) { note.style.color = '#ff4444'; note.textContent = '⚠ Please fill in all fields.'; return; }
  if (!email.includes('@')) { note.style.color = '#ff4444'; note.textContent = '⚠ Please enter a valid email.'; return; }

  // Mailto fallback
  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
  window.open(`mailto:vivesh2911@gmail.com?subject=${subject}&body=${body}`);

  note.style.color = '#00ff88';
  note.textContent = '✓ Opening your mail client... Thanks for reaching out!';
  document.getElementById('cfName').value = '';
  document.getElementById('cfEmail').value = '';
  document.getElementById('cfMsg').value = '';
}
