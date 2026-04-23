const axios = require('axios');
const { config } = require('../config/config');

const cache = {};
const CACHE_EXPIRY_MINUTES = 5;

class NewsService {
  static async getNews(symbol) {
    const cacheKey = `news_${symbol}`;
    if (cache[cacheKey] && this._isCacheValid(cache[cacheKey])) {
      return cache[cacheKey].data;
    }

    if (!config.GNEWS_API_KEY) {
      console.error('ERROR: GNEWS_API_KEY is missing.');
      return [];
    }

    try {
      const query = `${symbol} stock market`;
      const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=10&token=${config.GNEWS_API_KEY}`;

      const response = await axios.get(url);
      const articles = response.data.articles || [];

      const formattedNews = articles.map((art) => ({
        title: art.title,
        description: art.description,
        content: art.content,
        url: art.url,
        image: art.image,
        publishedAt: art.publishedAt,
        source: art.source?.name || 'Unknown',
      }));

      cache[cacheKey] = { data: formattedNews, timestamp: Date.now() };
      return formattedNews;
    } catch (error) {
      console.error(`GNews Error: ${error.message}`);
      return [];
    }
  }

  static async getGeneralMarketNews() {
    const cacheKey = 'general_market_news';
    if (cache[cacheKey] && this._isCacheValid(cache[cacheKey])) {
      return cache[cacheKey].data;
    }

    if (!config.GNEWS_API_KEY) {
      return [];
    }

    try {
      const query = 'global stock market finance';
      const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=10&token=${config.GNEWS_API_KEY}`;

      const response = await axios.get(url);
      const articles = response.data.articles || [];

      const formattedNews = articles.map((art) => ({
        title: art.title,
        description: art.description,
        url: art.url,
        image: art.image,
        publishedAt: art.publishedAt,
        source: art.source?.name || 'Unknown',
      }));

      cache[cacheKey] = { data: formattedNews, timestamp: Date.now() };
      return formattedNews;
    } catch (error) {
      console.error(`GNews Error: ${error.message}`);
      return [];
    }
  }

  static _isCacheValid(cacheEntry) {
    const now = Date.now();
    const elapsedMinutes = (now - cacheEntry.timestamp) / (1000 * 60);
    return elapsedMinutes < CACHE_EXPIRY_MINUTES;
  }
}

module.exports = NewsService;
