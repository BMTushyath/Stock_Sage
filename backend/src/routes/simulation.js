const express = require('express');

const router = express.Router();

function getRiskVolatility(riskLevel) {
  const volatility = {
    conservative: 0.02,
    moderate: 0.05,
    aggressive: 0.1,
  };

  return volatility[riskLevel] || 0.05;
}

function generateSimulation(symbol, amount, days, riskLevel) {
  const dailyVolatility = getRiskVolatility(riskLevel);
  const values = [];
  let portfolio = amount;

  for (let day = 1; day <= days; day += 1) {
    const dailyReturn = (Math.random() - 0.5) * dailyVolatility;
    portfolio *= 1 + dailyReturn;

    values.push({
      day,
      value: parseFloat(Math.max(0, portfolio).toFixed(2)),
    });
  }

  const finalValue = values[values.length - 1]?.value ?? amount;
  const totalReturn = ((finalValue - amount) / amount) * 100;

  return {
    symbol: symbol.toUpperCase(),
    initial_amount: parseFloat(amount.toFixed(2)),
    final_amount: finalValue,
    percentage_return: parseFloat(totalReturn.toFixed(2)),
    graph_data: values,
  };
}

// POST /simulation/simulate
router.post('/simulate', async (req, res) => {
  try {
    const { symbol, amount, days, risk_level } = req.body;

    if (!symbol || !amount || !days || !risk_level) {
      return res.status(400).json({
        detail: 'symbol, amount, days, and risk_level are required',
      });
    }

    res.json(
      generateSimulation(
        symbol,
        Number(amount),
        Number(days),
        risk_level
      )
    );
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /simulation/backtest
router.get('/backtest', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'symbol is required' });
    }

    const winningTrades = Math.floor(Math.random() * 20) + 55;
    const losingTrades = Math.floor(Math.random() * 15) + 15;
    const accuracy = (
      (winningTrades / (winningTrades + losingTrades)) *
      100
    ).toFixed(1);
    const profitLoss = (Math.random() * 18 + 4).toFixed(2);

    res.json({
      symbol: symbol.toUpperCase(),
      accuracy: `${accuracy}%`,
      profit_loss: `+${profitLoss}%`,
      period: 'Last 90 Days',
      winning_trades: winningTrades,
      losing_trades: losingTrades,
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
