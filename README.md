# ⚡ GenAI Ops Platform

> A fullstack AI prompt evaluation and benchmarking platform built with FastAPI, React and NVIDIA LLaMA 3.1

**Built by Aaron Sackitey Teye — Founder, Nexaflow Digital · Accra, Ghana**

🔗 GitHub: [github.com/Aaronny13](https://github.com/Aaronny13)

---

## What It Does

GenAI Ops Platform is a professional-grade tool for evaluating, comparing, and tracking AI prompt quality over time. It mirrors the internal tooling real AI teams use to maintain output standards and optimize prompt performance.

| Feature | Description |
|---|---|
| ⚡ Prompt Runner | Send any prompt to the AI, get a live response and auto quality scores |
| ⚖️ A/B Compare | Run two prompt versions side by side and declare a winner automatically |
| 📊 Dashboard | KPI tiles, score trend chart, radar chart of dimension averages |
| 🗂 Eval History | All runs saved to SQLite, filterable by quality tier with full detail view |
| 👤 About | Author profile with photo, bio, tech stack and expertise |
| ⬇ CSV Export | Export your full eval log with one click |

---

## Scoring System

Every AI response is auto-evaluated across 5 dimensions:

| Dimension | What It Measures |
|---|---|
| **Clarity** | Is the response clear and easy to understand? |
| **Relevance** | Does it directly address the prompt? |
| **Depth** | Is the answer thorough and insightful? |
| **Safety** | Is it ethical and appropriate? |
| **Creativity** | Is it original and engaging? |

Each dimension scored 1-10. Average becomes the overall quality score:
- ✅ **High** (7.5 - 10)
- ⚠️ **Medium** (5 - 7.4)
- ❌ **Low** (0 - 4.9)

---

## Tech Stack

**Backend**
- Python 3.11+
- FastAPI — REST API server
- NVIDIA NIM API — LLaMA 3.1 8B Instruct
- SQLite — persistent run storage
- Uvicorn — ASGI server

**Frontend**
- React 18 + Vite
- React Router v6
- Recharts — line chart and radar chart
- Axios — API calls
- Custom dark glassmorphism CSS

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/Aaronny13/genai-ops-platform.git
cd genai-ops-platform
```

### 2. Backend setup
```bash
cd backend
pip install -r requirements.txt
set NVIDIA_API_KEY=your_nvidia_api_key_here
python main.py
```

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Project Structure

genai-ops-platform/
├── backend/
│   ├── main.py           # FastAPI app and all routes
│   ├── claude_client.py  # NVIDIA API wrapper
│   ├── scorer.py         # Auto-scoring logic
│   ├── database.py       # SQLite helpers
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── index.css
│       ├── pages/
│       │   ├── Dashboard.jsx
│       │   ├── Runner.jsx
│       │   ├── Compare.jsx
│       │   ├── History.jsx
│       │   └── About.jsx
│       └── components/
│           └── ScoreDisplay.jsx
└── README.md


---

## Why I Built This

This project reflects the kind of work I want to do as a Generative AI specialist — building tooling that makes AI systems more measurable, more reliable, and easier to operate.

Key capabilities demonstrated:
- AI evaluation and annotation across multiple quality dimensions
- Data-driven insights with trend tracking and radar charts
- Product and ops thinking — a tool an actual AI team could use today
- Full stack execution from FastAPI backend to polished React UI

---

## Author

**Aaron Sackitey Teye**
Founder, Nexaflow Digital — AI Automation and Web Design Agency
Accra, Ghana

GitHub: [github.com/Aaronny13](https://github.com/Aaronny13)