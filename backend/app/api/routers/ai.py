from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db
from app.models import Holding, Portfolio, User
from app.schemas.ai import PortfolioRecommendation
from app.services.yfinance_service import fetch_prices
from app.services.ai_service import compute_recommendations
from .auth import get_current_user


router = APIRouter(prefix="/ai", tags=["ai"])


@router.get("/recommendations/{portfolio_id}", response_model=PortfolioRecommendation)
async def recommendations(
    portfolio_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    result = await db.execute(
        select(Portfolio).where(Portfolio.id == portfolio_id, Portfolio.owner_id == current_user.id)
    )
    portfolio = result.scalar_one_or_none()
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    result = await db.execute(select(Holding).where(Holding.portfolio_id == portfolio.id))
    holdings = result.scalars().all()
    if not holdings:
        raise HTTPException(status_code=400, detail="Portfolio has no holdings")

    symbols = [h.symbol for h in holdings]
    prices = await fetch_prices(symbols)
    if prices is None or prices.empty:
        raise HTTPException(status_code=502, detail="Failed to fetch price data")

    holdings_data = [
        {"symbol": h.symbol, "quantity": float(h.quantity), "average_price": float(h.average_price)}
        for h in holdings
    ]

    rec = compute_recommendations(holdings_data, prices)
    return PortfolioRecommendation(**rec)
