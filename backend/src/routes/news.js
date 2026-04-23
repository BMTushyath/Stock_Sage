const express = require('express');
const NewsService = require('../services/news');
const sentimentService = require('../services/sentiment');

const router = express.Router();

// GET /news/get-news
router.get('/get-news', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const news = await NewsService.getNews(symbol);
    const sentiment = sentimentService.analyzeNewsList(news);

    res.json({
      symbol: symbol.toUpperCase(),
      news,
      sentiment,
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /news/bazaar-khabar
router.get('/bazaar-khabar', async (req, res) => {
  try {
    const news = await NewsService.getGeneralMarketNews();
    res.json({ news });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
