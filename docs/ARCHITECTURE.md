# Architecture — Milestone 1

## Current system

```mermaid
flowchart TD
    Visitor[Visitor / Recruiter / Client] --> UI[React + TypeScript]
    UI -->|GET /api/health| API[FastAPI]
    UI -->|GET /api/portfolio| API
    API --> Content[Typed portfolio content]
```

The first milestone deliberately keeps portfolio content in a typed backend module. This gives the frontend a real API integration while avoiding premature database complexity.

## Planned evolution

```mermaid
flowchart TD
    UI[React frontend] --> API[FastAPI]
    API --> PG[(PostgreSQL + pgvector)]
    API --> RAG[RAG service]
    API --> CV[Computer vision service]
    RAG --> LLM[LLM provider]
    CV --> MODELS[YOLO / OCR]
    API --> MAIL[Email notification provider]
```

## Design principles

- Keep the first release small and deployable.
- Separate UI components, content, and API calls.
- Validate API responses with Pydantic.
- Keep secrets in environment variables; never commit `.env` files.
- Add databases and AI infrastructure only when a feature needs them.
- Clearly distinguish completed work from planned demonstrations.
