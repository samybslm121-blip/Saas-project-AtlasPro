import asyncio
from typing import List, Optional

import pandas as pd
import yfinance as yf


async def _fetch_single(symbol: str) -> pd.Series:
    loop = asyncio.get_running_loop()

    def blocking():
        data = yf.download(symbol, period="6mo", interval="1d", progress=False)
        if data is None or data.empty:
            return pd.Series(dtype=float)
        return data["Adj Close"].rename(symbol)

    return await loop.run_in_executor(None, blocking)


async def fetch_prices(symbols: List[str]) -> Optional[pd.DataFrame]:
    tasks = [_fetch_single(s) for s in symbols]
    series_list = await asyncio.gather(*tasks)
    non_empty = [s for s in series_list if not s.empty]
    if not non_empty:
        return None
    return pd.concat(non_empty, axis=1).dropna(how="all")


async def fetch_history(symbols: List[str], period: str = "3mo", interval: str = "1d") -> Optional[pd.DataFrame]:
    loop = asyncio.get_running_loop()

    def blocking():
        data = yf.download(symbols, period=period, interval=interval, progress=False, group_by="ticker")
        if data is None or data.empty:
            return pd.DataFrame()
        if isinstance(data.columns, pd.MultiIndex):
            closes = data.xs("Adj Close", axis=1, level=1)
        else:
            closes = data["Adj Close"].to_frame()
        return closes

    df = await loop.run_in_executor(None, blocking)
    if df is None or df.empty:
        return None
    return df.dropna(how="all")
