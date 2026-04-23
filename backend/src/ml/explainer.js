class MLExplainer {
  static calculateIndicators(history) {
    // Calculate RSI, SMA, and other indicators from historical data
    const df = history.map((h) => ({
      ...h,
      RSI: this._calculateRSI(history, history.indexOf(h)),
      SMA_20: this._calculateSMA(history, history.indexOf(h), 20),
      SMA_50: this._calculateSMA(history, history.indexOf(h), 50),
    }));
    return df;
  }

  static _calculateSMA(history, index, period) {
    if (index < period - 1) return null;
    let sum = 0;
    for (let i = index - period + 1; i <= index; i++) {
      sum += history[i].close;
    }
    return sum / period;
  }

  static _calculateRSI(history, index, period = 14) {
    if (index < period) return null;

    let gains = 0;
    let losses = 0;

    for (let i = index - period + 1; i <= index; i++) {
      const change = history[i].close - history[i - 1].close;
      if (change > 0) {
        gains += change;
      } else {
        losses += Math.abs(change);
      }
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;
    const rs = avgGain / avgLoss;
    const rsi = 100 - 100 / (1 + rs);

    return rsi;
  }

  static getExplanation(indicators, sentimentLabel) {
    const { RSI, SMA_20, price } = indicators;
    let explanation = 'Market Analysis: ';

    if (RSI) {
      if (RSI > 70) {
        explanation += 'RSI indicates overbought conditions. ';
      } else if (RSI < 30) {
        explanation += 'RSI indicates oversold conditions. ';
      }
    }

    if (SMA_20 && price) {
      if (price > SMA_20) {
        explanation += 'Price is above 20-day moving average. ';
      } else {
        explanation += 'Price is below 20-day moving average. ';
      }
    }

    explanation += `Sentiment is ${sentimentLabel}.`;

    return explanation;
  }
}

module.exports = MLExplainer;
