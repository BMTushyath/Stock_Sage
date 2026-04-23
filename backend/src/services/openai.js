const { OpenAI } = require('openai');
const { config } = require('../config/config');

class OpenAIService {
  static async getChatResponse(messages, context = null) {
    if (!config.OPENAI_API_KEY) {
      throw new Error('Missing OPENAI_API_KEY in .env');
    }

    const client = new OpenAI({
      apiKey: config.OPENAI_API_KEY,
    });

    // Enhance system prompt with context
    let systemMsg = 'You are StockSage AI, a professional stock market assistant.';
    if (context) {
      const { symbol, prediction, sentiment } = context;
      systemMsg += ` Current Context: Stock: ${symbol}, AI Prediction: ${prediction}, Market Sentiment: ${sentiment}.`;
    }

    // Insert system message if not present
    const messagesWithSystem = [...messages];
    if (!messagesWithSystem || messagesWithSystem[0]?.role !== 'system') {
      messagesWithSystem.unshift({ role: 'system', content: systemMsg });
    }

    try {
      const response = await client.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: messagesWithSystem,
      });

      return response.choices[0].message.content;
    } catch (error) {
      if (error.status === 401) {
        throw new Error('OpenAI API Authentication failed. Please check your API key configuration.');
      }
      throw new Error(`OpenAI Error: ${error.message}`);
    }
  }
}

module.exports = OpenAIService;
