# 🚀 SaaS Monorepo smartsuccessaladdin — FastAPI & Next.js

This repository contains a full-stack SaaS boilerplate with:

- **Backend** → [FastAPI](https://fastapi.tiangolo.com/) (Python 3.11)
- **Frontend** → [Next.js 15](https://nextjs.org/) (React 19)
- **Database** → PostgreSQL 16
- **Orchestration** → Docker Compose with isolated profiles

---

## 🧩 Project Structure

```

.
├── backend/                 # FastAPI backend
│   ├── Dockerfile
│   ├── .env.example
│   ├── app/
│   └── ...
│
├── smartsuccessaladin/      # Next.js frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── next.config.mjs
│   └── ...
│
├── docker-compose.yml
└── README.md

````

---

## ⚙️ Requirements

- **Docker** ≥ 24  
- **Docker Compose** ≥ 2.20  
- **pnpm** (optional for local frontend testing)  
- **Python 3.11** (optional for backend testing without Docker)

---

## 🔧 Environment Setup

Copy the example environment file:

```bash
cp backend/.env.example backend/.env
````

Default content:

```env
DATABASE_URL=postgresql+asyncpg://app:app@db:5432/app
JWT_SECRET=XXXXXXXXXXXX
CORS_ORIGINS=http://localhost:3000
ENVIRONMENT=development
```

---

## 🐋 Run the Stack with Docker Compose

This project uses **Docker Compose profiles** to switch between modes.

### 🔹 Backend Only (API + Database)

Starts:

* PostgreSQL
* FastAPI backend

```bash
docker compose --profile backend up -d
```

**Access:**

* API → [http://localhost:8000/docs](http://localhost:8000/docs)
* Database → localhost:5432 (`user=app`, `password=app`)

---

### 🔹 Full Stack (Frontend + Backend + Database)

Starts:

* PostgreSQL
* FastAPI backend
* Next.js frontend

```bash
docker compose --profile full up -d
```

**Access:**

* Frontend → [http://localhost:3000](http://localhost:3000)
* Backend → [http://localhost:8000](http://localhost:8000)

---

### 🔹 Logs & Teardown

Follow logs:

```bash
docker compose logs -f
```

Stop everything:

```bash
docker compose down
```

Remove volumes and orphans:

```bash
docker compose down -v --remove-orphans
```

---

## 🧰 Development Mode (Hot Reload)

For live reload during development, create a file named `docker-compose.override.yml`:

```yaml
version: "3.9"
services:
  backend:
    volumes:
      - ./backend:/app
    command: uvicorn main:app --host 0.0.0.0 --port 8000 --reload

  frontend:
    volumes:
      - ./smartsuccessaladin:/app
    command: pnpm dev
```

Then run:

```bash
docker compose --profile full up
```

The backend (FastAPI) and frontend (Next.js) will automatically reload when code changes.

---

## 🧪 Health Checks

Backend:

```bash
curl http://localhost:8000/health
```

Frontend:

```bash
curl http://localhost:3000
```

---

## 🧹 Clean & Rebuild

Clean everything:

```bash
docker compose down -v --remove-orphans
docker system prune -f
```

Force rebuild all images:

```bash
docker compose build --no-cache
```

---

## ⚡ Local Development (Without Docker)

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend

```bash
cd smartsuccessaladin
pnpm install
pnpm dev
```

## 🚀 Common Commands

| Action           | Command                                   |
| ---------------- | ----------------------------------------- |
| Run backend only | `docker compose --profile backend up -d`  |
| Run full stack   | `docker compose --profile full up -d`     |
| View logs        | `docker compose logs -f`                  |
| Stop all         | `docker compose down`                     |
| Clean everything | `docker compose down -v --remove-orphans` |
| Force rebuild    | `docker compose build --no-cache`         |