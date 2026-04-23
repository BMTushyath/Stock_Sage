const { config } = require('../config/config');
const axios = require('axios');

class ExternalAPIService {
  static async getAlphaVantagePrice(symbol) {
    try {
      const normalizedSymbol = String(symbol || '').trim().toUpperCase();

      if (['BTC', 'ETH', 'SOL', 'DOGE', 'XRP', 'ADA'].includes(normalizedSymbol)) {
        const response = await axios.get('https://www.alphavantage.co/query', {
          params: {
            function: 'CURRENCY_EXCHANGE_RATE',
            from_currency: normalizedSymbol,
            to_currency: 'USD',
            apikey: config.ALPHA_VANTAGE_API_KEY,
          },
        });

        const rate = parseFloat(
          response.data?.['Realtime Currency Exchange Rate']?.['5. Exchange Rate']
        );
        return Number.isFinite(rate) ? rate : null;
      }

      const response = await axios.get(
        `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${normalizedSymbol}&apikey=${config.ALPHA_VANTAGE_API_KEY}`
      );

      const quote = response.data['Global Quote'];
      const price = parseFloat(quote['05. price']);
      return price || null;
    } catch (error) {
      console.error(`Alpha Vantage Error: ${error.message}`);
      return null;
    }
  }

  static async getAlphaVantageHistory(symbol) {
    try {
      const normalizedSymbol = String(symbol || '').trim().toUpperCase();
      const isCrypto = ['BTC', 'ETH', 'SOL', 'DOGE', 'XRP', 'ADA'].includes(
        normalizedSymbol
      );

      const response = await axios.get('https://www.alphavantage.co/query', {
        params: isCrypto
          ? {
              function: 'DIGITAL_CURRENCY_DAILY',
              symbol: normalizedSymbol,
              market: 'USD',
              apikey: config.ALPHA_VANTAGE_API_KEY,
            }
          : {
              function: 'TIME_SERIES_DAILY',
              symbol: normalizedSymbol,
              apikey: config.ALPHA_VANTAGE_API_KEY,
            },
      });

      const timeSeriesKey = Object.keys(response.data).find((key) =>
        key.startsWith('Time Series')
      );

      if (!timeSeriesKey) {
        return null;
      }

      const timeSeries = response.data[timeSeriesKey];
      const history = Object.entries(timeSeries)
        .slice(0, 100)
        .reverse()
        .map(([date, data]) => ({
          date,
          open: parseFloat(data[isCrypto ? '1a. open (USD)' : '1. open']),
          high: parseFloat(data[isCrypto ? '2a. high (USD)' : '2. high']),
          low: parseFloat(data[isCrypto ? '3a. low (USD)' : '3. low']),
          close: parseFloat(data[isCrypto ? '4a. close (USD)' : '4. close']),
          volume: parseFloat(data['5. volume']),
        }));

      return history;
    } catch (error) {
      console.error(`Alpha Vantage Error: ${error.message}`);
      return null;
    }
  }
}

module.exports = ExternalAPIService;
