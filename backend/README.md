## FastAPI Backend for Financial App

### Features
- JWT auth (signup/login/me)
- CRUD for portfolios and holdings
- Yahoo Finance integration via `yfinance`
- AI recommendations using simple min-variance model
- Swagger at `/docs`
- CORS for front-end

### Quickstart (Docker)
1. docker compose up -d --build
2. Open http://localhost:8000/docs

### Quickstart (Local Python)
1. python -m venv .venv && source .venv/bin/activate
2. pip install -r requirements.txt
3. export DATABASE_URL=postgresql+asyncpg://app:app@localhost:5432/app
4. uvicorn app.main:app --reload

### Environment
See `.env.example` for configuration.
