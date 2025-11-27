from datetime import date, datetime
from typing import List, Optional

from pydantic import BaseModel


class PortfolioHistoryPoint(BaseModel):
    date: date
    value: float


class PortfolioHistory(BaseModel):
    portfolio_id: int
    points: List[PortfolioHistoryPoint]


class RiskPoint(BaseModel):
    date: date
    volatility: float
    drawdown: float
    var: float


class RiskOverview(BaseModel):
    portfolio_id: int
    volatility_annualized: float
    sharpe_ratio: float
    sortino_ratio: float
    max_drawdown: float
    parametric_var: float
    historical_var: float
    current_value: float
    daily: List[RiskPoint]


class TransactionOut(BaseModel):
    id: str
    date: datetime
    type: str
    symbol: str
    quantity: float
    price: float
    total: float
    fees: float


class MacroKPI(BaseModel):
    name: str
    value: float
    change_percent: float
    trend: str
    description: Optional[str] = None


class CorrelationItem(BaseModel):
    pair: str
    correlation: float


class AlertItem(BaseModel):
    type: str
    title: str
    message: str
