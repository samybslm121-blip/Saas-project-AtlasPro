from contextlib import asynccontextmanager
from typing import Iterable

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.core.database import Base, engine
from app import models  # noqa: F401 - ensure models are imported before create_all
from app.api.routers import auth_router, portfolio_router, ai_router, analytics_router


settings = get_settings()


def _normalize_cors(origins: object) -> list[str]:
    if isinstance(origins, str):
        return [o.strip() for o in origins.split(",") if o.strip()]
    if isinstance(origins, Iterable):
        return [str(o) for o in origins]
    return ["http://localhost:3000"]


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: create database schema (for quick start). Use Alembic for production migrations.
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    # Shutdown: nothing special


tags_metadata = [
    {"name": "auth", "description": "User authentication and profile"},
    {"name": "portfolios", "description": "Manage portfolios and holdings"},
    {"name": "ai", "description": "AI-driven portfolio analytics"},
]


app = FastAPI(
    title="Financial Backend API",
    version="0.1.0",
    openapi_tags=tags_metadata,
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=_normalize_cors(settings.cors_origins),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/healthz")
async def healthcheck():
    return {"status": "ok"}


app.include_router(auth_router)
app.include_router(portfolio_router)
app.include_router(ai_router)
app.include_router(analytics_router)
