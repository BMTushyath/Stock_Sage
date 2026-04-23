const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

// POST /focal/vote
router.post('/vote', async (req, res) => {
  try {
    const { symbol, decision } = req.body;

    if (!symbol || !decision) {
      return res
        .status(400)
        .json({ detail: 'symbol and decision are required' });
    }

    if (!['bullish', 'bearish'].includes(decision)) {
      return res.status(400).json({ detail: 'decision must be valid' });
    }

    const db = getDb();
    await db.collection('focal_votes').insertOne({
      symbol: symbol.toUpperCase(),
      decision,
      created_at: new Date(),
    });

    res.status(201).json({ message: 'Vote recorded' });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /focal/results
router.get('/results', async (req, res) => {
  try {
    const { symbol } = req.query;

    if (!symbol) {
      return res.status(400).json({ detail: 'symbol is required' });
    }

    const db = getDb();
    const votes = await db
      .collection('focal_votes')
      .find({ symbol: symbol.toUpperCase() })
      .toArray();

    const bullishVotes = votes.filter((vote) => vote.decision === 'bullish').length;
    const bearishVotes = votes.filter((vote) => vote.decision === 'bearish').length;
    const totalVotes = votes.length;

    res.json({
      symbol: symbol.toUpperCase(),
      bullish: bullishVotes,
      bearish: bearishVotes,
      total_votes: totalVotes,
      bullish_percentage:
        totalVotes === 0 ? 50 : Math.round((bullishVotes / totalVotes) * 100),
      bearish_percentage:
        totalVotes === 0 ? 50 : Math.round((bearishVotes / totalVotes) * 100),
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
