from .auth import router as auth_router
from .portfolio import router as portfolio_router
from .ai import router as ai_router

__all__ = [
    "auth_router",
    "portfolio_router",
    "ai_router",
]

