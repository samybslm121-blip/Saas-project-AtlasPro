from __future__ import annotations

import numpy as np
import pandas as pd
from sklearn.covariance import LedoitWolf


def compute_recommendations(holdings: list[dict], prices: pd.DataFrame) -> dict:
    symbols = [h["symbol"] for h in holdings]
    prices = prices[symbols].dropna()
    if prices.shape[0] < 10:
        # Not enough history; return neutral suggestions
        weights_current = np.array([1.0 / len(symbols)] * len(symbols))
        current_prices = prices.iloc[-1].to_numpy()
        return _format_response(symbols, current_prices, weights_current, weights_current)

    returns = prices.pct_change().dropna()

    # Current weights by market value
    last_prices = prices.iloc[-1]
    values = np.array(
        [
            (float(h.get("quantity", 0)) * float(last_prices.get(h["symbol"], 0)))
            if h["symbol"] in last_prices
            else 0.0
            for h in holdings
        ],
        dtype=float,
    )
    total_value = float(np.sum(values)) or 1.0
    weights_current = values / total_value

    # Target weights via minimum variance (Ledoit-Wolf)
    cov = LedoitWolf().fit(returns.to_numpy()).covariance_
    inv_cov = np.linalg.pinv(cov)
    ones = np.ones(len(symbols))
    w_mv = inv_cov @ ones
    w_mv = w_mv / np.sum(w_mv)

    current_prices = last_prices[symbols].to_numpy(dtype=float)
    return _format_response(symbols, current_prices, weights_current, w_mv)


def _format_response(
    symbols: list[str],
    current_prices: np.ndarray,
    w_current: np.ndarray,
    w_target: np.ndarray,
) -> dict:
    exp_return = float(np.dot(w_target, np.zeros_like(w_target)))  # placeholder
    exp_vol = float(np.sqrt(np.dot(w_target, w_target)))

    items = []
    for i, symbol in enumerate(symbols):
        items.append(
            {
                "symbol": symbol,
                "current_price": float(current_prices[i]) if i < len(current_prices) else 0.0,
                "weight_current": float(w_current[i]),
                "weight_target": float(w_target[i]),
                "action": _action_from_delta(w_target[i] - w_current[i]),
            }
        )

    return {
        "expected_return": exp_return,
        "expected_volatility": exp_vol,
        "items": items,
    }


def _action_from_delta(delta: float) -> str:
    if delta > 0.02:
        return "buy"
    if delta < -0.02:
        return "sell"
    return "hold"
