from typing import List
from pydantic import BaseModel


class RecommendationItem(BaseModel):
    symbol: str
    current_price: float
    weight_current: float
    weight_target: float
    action: str


class PortfolioRecommendation(BaseModel):
    expected_return: float
    expected_volatility: float
    items: List[RecommendationItem]
