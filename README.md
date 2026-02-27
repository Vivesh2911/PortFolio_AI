# Vivesh Portfolio — React + Python FastAPI

Full portfolio with AI Chatbot, Voice Navigation, JD Fit Score, and Contact Form.

```
vivesh-portfolio/
├── backend/               ← Python FastAPI
│   ├── main.py            ← API routes: /api/chat, /api/jd-score, /api/contact
│   ├── requirements.txt
│   └── .env               ← Groq API key (already filled in)
│
└── frontend/              ← React (Create React App)
    ├── public/index.html
    ├── package.json       ← proxy → localhost:8000
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── Navbar.jsx      ← Voice navigation
        │   ├── Hero.jsx
        │   ├── About.jsx
        │   ├── Skills.jsx
        │   ├── Projects.jsx    ← Filter by AI/ML/Full Stack/Data
        │   ├── Experience.jsx
        │   ├── JDScore.jsx     ← AI job fit analyzer
        │   ├── Chatbot.jsx     ← AI chatbot via Groq
        │   ├── Contact.jsx     ← Form → FastAPI
        │   ├── ParticleCanvas.jsx
        │   └── Cursor.jsx
        └── index.css
```

---

## 🚀 HOW TO RUN (2 terminals)

### Prerequisites
- Python 3.9+ installed
- Node.js 16+ installed

---

### TERMINAL 1 — Start Python Backend

```bash
cd vivesh-portfolio/backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start FastAPI server
uvicorn main:app --reload --port 8000
```

✅ Backend running at: http://localhost:8000
✅ API docs at: http://localhost:8000/docs

---

### TERMINAL 2 — Start React Frontend

```bash
cd vivesh-portfolio/frontend

# Install dependencies
npm install

# Start React app
npm start
```

✅ Portfolio at: http://localhost:3000

---

## ✅ Features

| Feature              | Route           | Description                          |
|----------------------|-----------------|--------------------------------------|
| AI Chatbot           | POST /api/chat  | Groq + Llama 3.3, talks as Vivesh    |
| JD Fit Score         | POST /api/jd-score | AI scores resume vs job desc      |
| Contact Form         | POST /api/contact  | Logs message, returns confirmation |
| Voice Navigation     | (browser API)   | Say "go to projects", "show skills"  |
| Particle Background  | (canvas)        | Animated particles + connections     |

---

## 🔑 API Key

The `.env` file in `/backend/` already has your Groq key.
If it ever expires, get a new free key at https://console.groq.com

---

## 🌐 Deploy Later

- **Backend**: Render.com (free) — push backend folder to GitHub, deploy as web service, add GROQ_API_KEY env var
- **Frontend**: Vercel (free) — push frontend folder, set `REACT_APP_API_URL` to your Render URL, update proxy in package.json
