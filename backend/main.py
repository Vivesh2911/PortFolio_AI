from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os
import httpx
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Vivesh Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_URL     = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL   = "llama-3.3-70b-versatile"

VIVESH_CONTEXT = """
You are VIVESH.AI — the personal AI assistant embedded in Vivesh Kumar Rajput's portfolio.
Speak confidently and naturally. Be concise (3-6 sentences unless detail is asked for).
Speak as Vivesh in first person OR about him in third person based on context.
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
1. NEoWallet — Next-gen digital wallet. React.js + Python/FastAPI. Secure auth, real-time balance, payments.
2. SpecForge — AI-powered spec/doc generator using Grok API + Python. Auto-generates technical specs.
3. Enkrypt — Python cryptography toolkit. Encryption algorithms, hashing, data security workflows.
4. Movie Recommendation System — Content-based ML. TMDB 5000 dataset, cosine similarity, Pandas + Scikit-learn.
5. Library Management System — Full-stack Django + PostgreSQL. Role-based access, book workflows, fines.
6. Weather Detection App — Python CLI + OpenWeatherMap API. Multi-city comparison, Matplotlib charts.
7. Emotion Reflection Tool — NLP emotion analyzer. React + TypeScript + Python + FastAPI.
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
Other: RabbitMQ, REST APIs, JWT Auth, DSA, OOP, Celery

== CERTIFICATIONS ==
Google Generative AI Certificate

== WHY HIRE ==
3rd year with real internship experience. Full-stack + AIML combo. 9+ diverse projects.
Uses cutting-edge tools. Fast learner, team player. Available immediately for internship.
"""

# ── Models ────────────────────────────────────────────────────────────────
class Message(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    messages: List[Message]

class JDRequest(BaseModel):
    job_description: str

class ContactRequest(BaseModel):
    name: str
    email: str
    message: str

# ── Health ─────────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"status": "Vivesh Portfolio API is running", "version": "1.0.0"}

# ── Chat endpoint ──────────────────────────────────────────────────────────
@app.post("/api/chat")
async def chat(request: ChatRequest):
    if not GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="GROQ_API_KEY not set in .env")
    try:
        messages = [{"role": "system", "content": VIVESH_CONTEXT}]
        messages += [{"role": m.role, "content": m.content} for m in request.messages[-12:]]

        async with httpx.AsyncClient(timeout=30) as client:
            res = await client.post(
                GROQ_URL,
                headers={"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"},
                json={"model": GROQ_MODEL, "messages": messages, "max_tokens": 500, "temperature": 0.7}
            )
            res.raise_for_status()
            data = res.json()
            reply = data["choices"][0]["message"]["content"]
            return {"reply": reply}
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ── JD Fit Score ───────────────────────────────────────────────────────────
@app.post("/api/jd-score")
async def jd_score(request: JDRequest):
    if not GROQ_API_KEY:
        raise HTTPException(status_code=500, detail="GROQ_API_KEY not set in .env")
    if len(request.job_description.strip()) < 30:
        raise HTTPException(status_code=400, detail="Job description too short")
    try:
        prompt = f"""Analyze how well Vivesh Kumar Rajput matches this job description.

Vivesh's profile:
- 3rd year B.E. AIML student, Starex University, Gurugram
- Skills: Python, JavaScript, React.js, Django, FastAPI, PostgreSQL, MongoDB, Pandas, NumPy, Scikit-learn, NLP, Grok API, Docker, Git, Power BI, Redis, Celery
- Experience: Jr. Full Stack Developer intern at Aquarian Immigration Services (Oct 2024–Jan 2025)
- Projects: NEoWallet (React+FastAPI), SpecForge (AI+Grok), Enkrypt (Python crypto), Movie Recommendation (ML), Library System (Django), Emotion Tool (NLP), SQRFT (React+PostgreSQL), Employee Eyes (Java+MongoDB)
- Certifications: Google Generative AI Certificate
- Available for internship immediately

Job Description:
{request.job_description}

Respond ONLY with valid JSON — no markdown, no extra text:
{{
  "score": <integer 0-100>,
  "verdict": "<STRONG FIT | GOOD FIT | PARTIAL FIT | WEAK FIT>",
  "summary": "<2-3 sentence honest assessment>",
  "matched_skills": ["skill1", "skill2"],
  "missing_skills": ["skill1", "skill2"]
}}"""

        async with httpx.AsyncClient(timeout=30) as client:
            res = await client.post(
                GROQ_URL,
                headers={"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"},
                json={"model": GROQ_MODEL, "messages": [{"role": "user", "content": prompt}], "max_tokens": 400, "temperature": 0.2}
            )
            res.raise_for_status()
            data = res.json()
            raw = data["choices"][0]["message"]["content"].strip()
            raw = raw.replace("```json", "").replace("```", "").strip()
            import json
            result = json.loads(raw)
            return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ── Contact form ───────────────────────────────────────────────────────────
@app.post("/api/contact")
async def contact(request: ContactRequest):
    if not request.name or not request.email or not request.message:
        raise HTTPException(status_code=400, detail="All fields are required")
    if "@" not in request.email:
        raise HTTPException(status_code=400, detail="Invalid email address")
    # In production: send email via SendGrid/SMTP here
    print(f"\n📩 New Contact Message")
    print(f"   From: {request.name} <{request.email}>")
    print(f"   Message: {request.message}\n")
    return {"success": True, "message": f"Thanks {request.name}! Vivesh will get back to you soon."}
