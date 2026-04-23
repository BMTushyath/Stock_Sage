const natural = require('natural');

class SentimentService {
  constructor() {
    this.analyzer = new natural.SentimentAnalyzer('English', natural.PorterStemmer, 'afinn');
  }

  analyzeNewsList(newsArticles) {
    if (!newsArticles || newsArticles.length === 0) {
      return { score: 0, label: 'neutral' };
    }

    let totalScore = 0;
    let textCount = 0;

    // Analyze titles and descriptions
    for (const article of newsArticles) {
      const text = (article.title || '') + ' ' + (article.description || '');
      if (text.trim()) {
        const tokens = text.toLowerCase().split(/\s+/);
        const score = this.analyzer.getSentiment(tokens);
        totalScore += score;
        textCount++;
      }
    }

    const avgScore = textCount > 0 ? totalScore / textCount : 0;

    // Normalize score to -1 to 1 range
    const normalizedScore = Math.max(-1, Math.min(1, avgScore));

    let label = 'neutral';
    if (normalizedScore > 0.1) {
      label = 'bullish';
    } else if (normalizedScore < -0.1) {
      label = 'bearish';
    }

    return {
      score: parseFloat(normalizedScore.toFixed(3)),
      label,
    };
  }

  analyzeSentiment(text) {
    const tokens = text.toLowerCase().split(/\s+/);
    const score = this.analyzer.getSentiment(tokens);
    const normalizedScore = Math.max(-1, Math.min(1, score));

    let label = 'neutral';
    if (normalizedScore > 0.1) {
      label = 'positive';
    } else if (normalizedScore < -0.1) {
      label = 'negative';
    }

    return {
      score: parseFloat(normalizedScore.toFixed(3)),
      label,
    };
  }
}

const sentimentService = new SentimentService();

module.exports = sentimentService;
