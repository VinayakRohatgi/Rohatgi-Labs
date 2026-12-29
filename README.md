# Rohatgi Labs

A creative engineering portfolio and future freelance platform.

## Stack

- Frontend: React, TypeScript, Vite, custom CSS
- Backend: Python, FastAPI, Pydantic
- Next milestones: PostgreSQL, AI/RAG services, computer vision, Docker, CI/CD, AWS

## Repository structure

```text
rohatgi-labs/
├── frontend/          # React portfolio
├── backend/           # FastAPI application
├── docs/              # Architecture and project notes
└── .gitignore
```

## Requirements

- Node.js 20+
- Python 3.11+
- Git

## Run locally

### 1. Start the API

```bash
cd backend
python -m venv .venv

# macOS/Linux
source .venv/bin/activate

# Windows PowerShell
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs  
Health check: http://localhost:8000/api/health

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL (normally http://localhost:5173).

The frontend reads `VITE_API_BASE_URL`, which defaults to `http://localhost:8000`.
Create `frontend/.env.local` if you need to override it:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## First milestone

- [x] Responsive portfolio landing page
- [x] Skills and project showcase based on the supplied resume
- [x] FastAPI health and portfolio endpoints
- [x] Frontend API connectivity indicator
- [ ] Real project screenshots and detailed case studies
- [ ] Contact form persistence
- [ ] Deployment and CI/CD

## Important content note

The project summaries reflect the resume. Add links, screenshots, metrics, and implementation details only when they are verified. Do not publish confidential project material.

## Suggested Git workflow

```bash
git init
git add .
git commit -m "chore: scaffold Rohatgi Labs portfolio"
```

Create a public GitHub repository named `rohatgi-labs`, then connect it:

```bash
git branch -M main
git remote add origin https://github.com/<your-github-username>/rohatgi-labs.git
git push -u origin main
```

## Roadmap

1. Foundation and portfolio UI
2. Project case-study pages and polished content
3. Contact workflow and PostgreSQL
4. Personal RAG assistant
5. Computer-vision playground
6. Docker, tests, CI/CD and cloud deployment
