from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.core.database import get_db
from app.models import Holding, Portfolio, User
from app.schemas import (
    HoldingCreate,
    HoldingOut,
    HoldingUpdate,
    PortfolioCreate,
    PortfolioOut,
    PortfolioUpdate,
)
from .auth import get_current_user


router = APIRouter(prefix="/portfolios", tags=["portfolios"])


@router.get("/", response_model=List[PortfolioOut])
async def list_portfolios(
    db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Portfolio)
        .where(Portfolio.owner_id == current_user.id)
        .options(selectinload(Portfolio.holdings))
    )
    portfolios = result.scalars().unique().all()
    return portfolios


@router.post("/", response_model=PortfolioOut, status_code=status.HTTP_201_CREATED)
async def create_portfolio(
    payload: PortfolioCreate, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    portfolio = Portfolio(
        name=payload.name,
        description=payload.description,
        owner_id=current_user.id,
    )
    db.add(portfolio)
    await db.flush()

    if payload.holdings:
        for h in payload.holdings:
            db.add(
                Holding(
                    portfolio_id=portfolio.id,
                    symbol=h.symbol.upper(),
                    quantity=h.quantity,
                    average_price=h.average_price,
                )
            )

    await db.commit()
    await db.refresh(portfolio)
    return portfolio


async def _get_user_portfolio(
    portfolio_id: int, db: AsyncSession, user_id: int
) -> Portfolio | None:
    result = await db.execute(
        select(Portfolio)
        .where(Portfolio.id == portfolio_id, Portfolio.owner_id == user_id)
        .options(selectinload(Portfolio.holdings))
    )
    return result.scalars().unique().one_or_none()


@router.get("/{portfolio_id}", response_model=PortfolioOut)
async def get_portfolio(
    portfolio_id: int, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    return portfolio


@router.put("/{portfolio_id}", response_model=PortfolioOut)
async def update_portfolio(
    portfolio_id: int,
    payload: PortfolioUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    if payload.name is not None:
        portfolio.name = payload.name
    if payload.description is not None:
        portfolio.description = payload.description

    await db.commit()
    await db.refresh(portfolio)
    return portfolio


@router.delete("/{portfolio_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_portfolio(
    portfolio_id: int, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_user)
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")
    await db.delete(portfolio)
    await db.commit()
    return None


@router.post("/{portfolio_id}/holdings", response_model=PortfolioOut)
async def add_holding(
    portfolio_id: int,
    payload: HoldingCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    holding = Holding(
        portfolio_id=portfolio.id,
        symbol=payload.symbol.upper(),
        quantity=payload.quantity,
        average_price=payload.average_price,
    )
    db.add(holding)
    await db.commit()
    await db.refresh(portfolio)
    return portfolio


@router.patch("/{portfolio_id}/holdings/{holding_id}", response_model=PortfolioOut)
async def update_holding(
    portfolio_id: int,
    holding_id: int,
    payload: HoldingUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    result = await db.execute(select(Holding).where(Holding.id == holding_id, Holding.portfolio_id == portfolio.id))
    holding = result.scalar_one_or_none()
    if holding is None:
        raise HTTPException(status_code=404, detail="Holding not found")

    if payload.symbol is not None:
        holding.symbol = payload.symbol.upper()
    if payload.quantity is not None:
        holding.quantity = payload.quantity
    if payload.average_price is not None:
        holding.average_price = payload.average_price

    await db.commit()
    await db.refresh(portfolio)
    return portfolio


@router.delete("/{portfolio_id}/holdings/{holding_id}", response_model=PortfolioOut)
async def delete_holding(
    portfolio_id: int,
    holding_id: int,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    portfolio = await _get_user_portfolio(portfolio_id, db, current_user.id)
    if portfolio is None:
        raise HTTPException(status_code=404, detail="Portfolio not found")

    result = await db.execute(select(Holding).where(Holding.id == holding_id, Holding.portfolio_id == portfolio.id))
    holding = result.scalar_one_or_none()
    if holding is None:
        raise HTTPException(status_code=404, detail="Holding not found")

    await db.delete(holding)
    await db.commit()

    await db.refresh(portfolio)
    return portfolio
