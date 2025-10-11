from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field


class HoldingBase(BaseModel):
    symbol: str = Field(..., min_length=1, max_length=16)
    quantity: float = Field(ge=0)
    average_price: float = Field(ge=0)


class HoldingCreate(HoldingBase):
    pass


class HoldingUpdate(BaseModel):
    symbol: Optional[str] = Field(None, min_length=1, max_length=16)
    quantity: Optional[float] = Field(None, ge=0)
    average_price: Optional[float] = Field(None, ge=0)


class HoldingOut(HoldingBase):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class PortfolioBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=500)


class PortfolioCreate(PortfolioBase):
    holdings: List[HoldingCreate] | None = None


class PortfolioUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = Field(None, max_length=500)


class PortfolioOut(PortfolioBase):
    id: int
    owner_id: int
    created_at: datetime
    holdings: List[HoldingOut] = []

    model_config = {"from_attributes": True}
