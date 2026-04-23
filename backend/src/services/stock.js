const axios = require('axios');
const { config } = require('../config/config');

// In-memory cache
const cache = {};
const CACHE_EXPIRY_MINUTES = 5;
const YAHOO_RANGE_MAP = {
  '1d': '1d',
  '5d': '5d',
  '1mo': '1mo',
  '3mo': '3mo',
  '6mo': '6mo',
  '1y': '1y',
  '5y': '5y',
};

class StockService {
  static async getStockPrice(symbol) {
    const normalizedSymbol = this._normalizeInputSymbol(symbol);
    const cacheKey = `${normalizedSymbol}_price`;
    if (cache[cacheKey] && this._isCacheValid(cache[cacheKey])) {
      return cache[cacheKey].data;
    }

    const alphaVantagePrice = await this._getAlphaVantagePrice(normalizedSymbol);
    if (alphaVantagePrice) {
      cache[cacheKey] = { data: alphaVantagePrice, timestamp: Date.now() };
      return alphaVantagePrice;
    }

    try {
      const yahooSymbols = this._getYahooSymbolCandidates(normalizedSymbol);

      for (const yahooSymbol of yahooSymbols) {
        const price = await this._getYahooPrice(yahooSymbol);
        if (price) {
          cache[cacheKey] = { data: price, timestamp: Date.now() };
          return price;
        }
      }

      return null;
    } catch (error) {
      console.error(`Error fetching price for ${normalizedSymbol}:`, error.message);
      return null;
    }
  }

  static async getHistoricalData(symbol, period = '1mo', interval = '1d') {
    const normalizedSymbol = this._normalizeInputSymbol(symbol);
    const cacheKey = `${normalizedSymbol}_${period}_${interval}`;
    if (cache[cacheKey] && this._isCacheValid(cache[cacheKey])) {
      return cache[cacheKey].data;
    }

    const alphaVantageHistory = await this._getAlphaVantageHistory(
      normalizedSymbol,
      interval
    );
    if (alphaVantageHistory?.length) {
      cache[cacheKey] = { data: alphaVantageHistory, timestamp: Date.now() };
      return alphaVantageHistory;
    }

    try {
      const yahooSymbols = this._getYahooSymbolCandidates(normalizedSymbol);

      for (const yahooSymbol of yahooSymbols) {
        const history = await this._getYahooHistory(yahooSymbol, period);
        if (history?.length) {
          cache[cacheKey] = { data: history, timestamp: Date.now() };
          return history;
        }
      }

      return null;
    } catch (error) {
      console.error(`Error fetching history for ${normalizedSymbol}:`, error.message);
      return null;
    }
  }

  static async getStockInfo(symbol) {
    const normalizedSymbol = this._normalizeInputSymbol(symbol);
    const cacheKey = `${normalizedSymbol}_info`;
    if (cache[cacheKey] && this._isCacheValid(cache[cacheKey], 60)) {
      return cache[cacheKey].data;
    }

    try {
      const response = await axios.get(
        `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${normalizedSymbol}&apikey=${config.ALPHA_VANTAGE_API_KEY}`
      );

      if (response.data?.Name) {
        const info = {
          name: response.data.Name || normalizedSymbol,
          sector: response.data.Sector || 'N/A',
          industry: response.data.Industry || 'N/A',
          summary: response.data.Description || 'N/A',
          currency: response.data.Currency || 'USD',
        };

        cache[cacheKey] = { data: info, timestamp: Date.now() };
        return info;
      }
    } catch (error) {
      console.error(`Error fetching info for ${normalizedSymbol}:`, error.message);
    }

    const yahooInfo = await this._getYahooInfo(normalizedSymbol);
    cache[cacheKey] = { data: yahooInfo, timestamp: Date.now() };
    return yahooInfo;
  }

  static _isCacheValid(cacheEntry, expiryMinutes = CACHE_EXPIRY_MINUTES) {
    const now = Date.now();
    const elapsedMinutes = (now - cacheEntry.timestamp) / (1000 * 60);
    return elapsedMinutes < expiryMinutes;
  }

  static _normalizeInputSymbol(symbol) {
    return String(symbol || '').trim().toUpperCase();
  }

  static _isCryptoSymbol(symbol) {
    return !symbol.includes('.') && ['BTC', 'ETH', 'SOL', 'DOGE', 'XRP', 'ADA'].includes(symbol);
  }

  static _getYahooSymbolCandidates(symbol) {
    if (this._isCryptoSymbol(symbol)) {
      return [`${symbol}-USD`, symbol];
    }

    if (symbol.includes('.')) {
      return [symbol];
    }

    return [symbol, `${symbol}.NS`, `${symbol}.BO`];
  }

  static async _getAlphaVantagePrice(symbol) {
    try {
      if (this._isCryptoSymbol(symbol)) {
        const response = await axios.get('https://www.alphavantage.co/query', {
          params: {
            function: 'CURRENCY_EXCHANGE_RATE',
            from_currency: symbol,
            to_currency: 'USD',
            apikey: config.ALPHA_VANTAGE_API_KEY,
          },
        });

        const rate = parseFloat(
          response.data?.['Realtime Currency Exchange Rate']?.['5. Exchange Rate']
        );
        return Number.isFinite(rate) ? rate : null;
      }

      const response = await axios.get('https://www.alphavantage.co/query', {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol,
          apikey: config.ALPHA_VANTAGE_API_KEY,
        },
      });

      const price = parseFloat(response.data?.['Global Quote']?.['05. price']);
      return Number.isFinite(price) ? price : null;
    } catch (error) {
      return null;
    }
  }

  static async _getAlphaVantageHistory(symbol, interval = '1d') {
    try {
      if (this._isCryptoSymbol(symbol)) {
        const response = await axios.get('https://www.alphavantage.co/query', {
          params: {
            function: 'DIGITAL_CURRENCY_DAILY',
            symbol,
            market: 'USD',
            apikey: config.ALPHA_VANTAGE_API_KEY,
          },
        });

        const series = response.data?.['Time Series (Digital Currency Daily)'];
        if (!series) {
          return null;
        }

        return Object.entries(series)
          .slice(0, 100)
          .reverse()
          .map(([date, data]) => ({
            date,
            open: parseFloat(data['1a. open (USD)']),
            high: parseFloat(data['2a. high (USD)']),
            low: parseFloat(data['3a. low (USD)']),
            close: parseFloat(data['4a. close (USD)']),
            volume: parseFloat(data['5. volume']),
          }));
      }

      const func = interval === '1d' ? 'TIME_SERIES_DAILY' : 'TIME_SERIES_INTRADAY';
      const params = {
        function: func,
        symbol,
        apikey: config.ALPHA_VANTAGE_API_KEY,
      };

      if (interval !== '1d') {
        params.interval = interval;
      }

      const response = await axios.get('https://www.alphavantage.co/query', { params });
      const timeSeriesKey = Object.keys(response.data).find((key) =>
        key.startsWith('Time Series')
      );

      if (!timeSeriesKey) {
        return null;
      }

      return Object.entries(response.data[timeSeriesKey])
        .slice(0, 100)
        .reverse()
        .map(([date, data]) => ({
          date,
          open: parseFloat(data['1. open']),
          high: parseFloat(data['2. high']),
          low: parseFloat(data['3. low']),
          close: parseFloat(data['4. close']),
          volume: parseInt(data['5. volume'], 10),
        }));
    } catch (error) {
      return null;
    }
  }

  static async _getYahooPrice(symbol) {
    try {
      const response = await axios.get(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`,
        {
          params: {
            range: '1d',
            interval: '1d',
          },
        }
      );

      const result = response.data?.chart?.result?.[0];
      const metaPrice = result?.meta?.regularMarketPrice;
      if (Number.isFinite(metaPrice)) {
        return metaPrice;
      }

      const closes = result?.indicators?.quote?.[0]?.close || [];
      const lastClose = [...closes].reverse().find((value) => Number.isFinite(value));
      return Number.isFinite(lastClose) ? lastClose : null;
    } catch (error) {
      return null;
    }
  }

  static async _getYahooHistory(symbol, period = '1mo') {
    try {
      const response = await axios.get(
        `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`,
        {
          params: {
            range: YAHOO_RANGE_MAP[period] || '3mo',
            interval: '1d',
          },
        }
      );

      const result = response.data?.chart?.result?.[0];
      const timestamps = result?.timestamp || [];
      const quote = result?.indicators?.quote?.[0];

      if (!timestamps.length || !quote) {
        return null;
      }

      return timestamps
        .map((timestamp, index) => ({
          date: new Date(timestamp * 1000).toISOString().split('T')[0],
          open: quote.open?.[index],
          high: quote.high?.[index],
          low: quote.low?.[index],
          close: quote.close?.[index],
          volume: quote.volume?.[index] || 0,
        }))
        .filter((item) => Number.isFinite(item.close));
    } catch (error) {
      return null;
    }
  }

  static async _getYahooInfo(symbol) {
    const candidates = this._getYahooSymbolCandidates(symbol);

    for (const candidate of candidates) {
      try {
        const response = await axios.get(
          `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${encodeURIComponent(candidate)}`,
          {
            params: {
              modules: 'price,assetProfile',
            },
          }
        );

        const result = response.data?.quoteSummary?.result?.[0];
        if (result) {
          return {
            name:
              result.price?.longName ||
              result.price?.shortName ||
              symbol,
            sector: result.assetProfile?.sector || 'N/A',
            industry: result.assetProfile?.industry || 'N/A',
            summary: result.assetProfile?.longBusinessSummary || 'N/A',
            currency: result.price?.currency || 'USD',
          };
        }
      } catch (error) {
        continue;
      }
    }

    return {
      name: symbol,
      sector: 'N/A',
      industry: 'N/A',
      summary: 'N/A',
      currency: 'USD',
    };
  }
}

module.exports = StockService;
