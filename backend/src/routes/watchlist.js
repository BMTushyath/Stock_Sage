const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { getDb } = require('../db/database');

const router = express.Router();

// POST /watchlist/add
router.post('/add', authenticateToken, async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.sub;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const db = getDb();
    await db.collection('watchlist').updateOne(
      { user_id: userId },
      { $addToSet: { symbols: symbol.toUpperCase() } },
      { upsert: true }
    );

    res.json({ message: `Added ${symbol} to watchlist` });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// POST /watchlist/remove
router.post('/remove', authenticateToken, async (req, res) => {
  try {
    const { symbol } = req.body;
    const userId = req.user.sub;

    if (!symbol) {
      return res.status(400).json({ detail: 'Symbol is required' });
    }

    const db = getDb();
    await db.collection('watchlist').updateOne(
      { user_id: userId },
      { $pull: { symbols: symbol.toUpperCase() } }
    );

    res.json({ message: `Removed ${symbol} from watchlist` });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /watchlist/get
router.get('/get', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.sub;

    const db = getDb();
    const watchlist = await db.collection('watchlist').findOne({ user_id: userId });

    res.json({ symbols: watchlist?.symbols || [] });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
