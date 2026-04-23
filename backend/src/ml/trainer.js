class MLTrainer {
  static predictNextPrice(history, sentimentScore) {
    if (!history || history.length < 2) {
      return { price: null, direction: 'neutral', confidence: 0 };
    }

    const lastPrice = history[history.length - 1].close;
    const prevPrice = history[history.length - 2].close;

    // Calculate trend
    const priceChange = lastPrice - prevPrice;
    const changePct = (priceChange / prevPrice) * 100;

    // Simple prediction: trend + sentiment
    const trendWeight = changePct * 0.6;
    const sentimentWeight = sentimentScore * 2;
    const predictedChange = (trendWeight + sentimentWeight) / 100;

    const predictedPrice = lastPrice * (1 + predictedChange);
    let direction = 'neutral';
    let confidence = 0.5;

    if (predictedChange > 0.01) {
      direction = 'bullish';
      confidence = Math.min(0.95, 0.5 + Math.abs(predictedChange) * 10);
    } else if (predictedChange < -0.01) {
      direction = 'bearish';
      confidence = Math.min(0.95, 0.5 + Math.abs(predictedChange) * 10);
    }

    return {
      price: parseFloat(predictedPrice.toFixed(2)),
      direction,
      confidence: parseFloat(confidence.toFixed(3)),
    };
  }
}

module.exports = MLTrainer;
