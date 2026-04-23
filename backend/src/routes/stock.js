const express = require('express');
const StockService = require('../services/stock');

const router = express.Router();

// GET /stock/get-stock-price
router.get('/get-stock-price', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const price = await StockService.getStockPrice(symbol);
    if (price === null) {
      return res.status(404).json({ detail: 'Stock not found' });
    }

    res.json({ symbol: symbol.toUpperCase(), price });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /stock/get-historical-data
router.get('/get-historical-data', async (req, res) => {
  try {
    const { symbol, period = '1mo' } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const history = await StockService.getHistoricalData(symbol, period);
    if (!history) {
      return res.status(404).json({ detail: 'Historical data not found' });
    }

    res.json({ symbol: symbol.toUpperCase(), history });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /stock/get-info
router.get('/get-info', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const info = await StockService.getStockInfo(symbol);
    res.json({ symbol: symbol.toUpperCase(), info });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
