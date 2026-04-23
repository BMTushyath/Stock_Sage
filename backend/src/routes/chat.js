const express = require('express');
const OpenAIService = require('../services/openai');

const router = express.Router();

// POST /chat/chat
router.post('/chat', async (req, res) => {
  try {
    const { messages, context } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ detail: 'messages array is required' });
    }

    const response = await OpenAIService.getChatResponse(messages, context);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
