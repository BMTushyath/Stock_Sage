const express = require('express');
const StockService = require('../services/stock');
const ExternalAPIService = require('../services/external_api');
const NewsService = require('../services/news');
const sentimentService = require('../services/sentiment');
const MLTrainer = require('../ml/trainer');
const MLExplainer = require('../ml/explainer');

const router = express.Router();

// GET /prediction/predict-full
router.get('/predict-full', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    // 1. Fetch Stock Data
    let price = await StockService.getStockPrice(symbol);
    let history = await StockService.getHistoricalData(symbol, '3mo');
    let isFallbackUsed = false;

    if (price === null || !history) {
      // Try fallback
      price = await ExternalAPIService.getAlphaVantagePrice(symbol);
      history = await ExternalAPIService.getAlphaVantageHistory(symbol);
      isFallbackUsed = true;
    }

    if (price === null || !history) {
      return res.status(404).json({
        detail: 'Stock data not found even with fallback.',
      });
    }

    // 2. Fetch News and Sentiment
    const news = await NewsService.getNews(symbol);
    const sentiment = sentimentService.analyzeNewsList(news);

    // 3. Generate Prediction
    const prediction = MLTrainer.predictNextPrice(history, sentiment.score);

    // 4. Generate Explanation
    const df = MLExplainer.calculateIndicators(history);
    const lastIndicators = {
      ...df[df.length - 1],
      price,
    };

    const explanation = MLExplainer.getExplanation(
      lastIndicators,
      sentiment.label
    );

    res.json({
      stock_symbol: symbol.toUpperCase(),
      current_price: price,
      predicted_price: prediction.price,
      direction: prediction.direction,
      confidence_score: prediction.confidence,
      sentiment_score: sentiment.score,
      sentiment_label: sentiment.label,
      explanation,
      is_fallback_used: isFallbackUsed,
      news_count: news.length,
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /prediction/top-predicted
router.get('/top-predicted', async (req, res) => {
  try {
    const symbols = [
      'AAPL',
      'MSFT',
      'GOOGL',
      'AMZN',
      'TSLA',
      'NVDA',
      'META',
      'NFLX',
      'AMD',
      'PYPL',
    ];

    const data = [];

    for (const s of symbols) {
      const price = Math.random() * 900 + 100;
      const change = Math.random() * 0.13 - 0.05;

      data.push({
        symbol: s,
        current_price: parseFloat(price.toFixed(2)),
        predicted_price: parseFloat((price * (1 + change)).toFixed(2)),
        predicted_change_pct: parseFloat((change * 100).toFixed(2)),
      });
    }

    const sorted = data.sort(
      (a, b) => b.predicted_change_pct - a.predicted_change_pct
    );

    res.json(sorted);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
