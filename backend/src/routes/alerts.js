const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { getDb, ObjectId } = require('../db/database');

const router = express.Router();

// POST /alerts/create
router.post('/create', authenticateToken, async (req, res) => {
  try {
    const { symbol, condition, value } = req.body;
    const userId = req.user.sub;

    if (!symbol || !condition || value === undefined) {
      return res.status(400).json({
        detail: 'symbol, condition, and value are required',
      });
    }

    const db = getDb();
    const alertDoc = {
      user_id: userId,
      symbol: symbol.toUpperCase(),
      condition,
      value,
      triggered: false,
      created_at: new Date(),
    };

    await db.collection('alerts').insertOne(alertDoc);
    res.status(201).json({ message: 'Alert set successfully' });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// GET /alerts/get
router.get('/get', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.sub;

    const db = getDb();
    const alerts = await db
      .collection('alerts')
      .find({ user_id: userId })
      .sort({ created_at: -1 })
      .limit(100)
      .toArray();

    // Convert ObjectId to string
    const formattedAlerts = alerts.map((a) => ({
      ...a,
      _id: a._id.toString(),
    }));

    res.json({ alerts: formattedAlerts });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

// DELETE /alerts/:alert_id
router.delete('/:alert_id', authenticateToken, async (req, res) => {
  try {
    const { alert_id } = req.params;
    const userId = req.user.sub;

    const db = getDb();
    await db.collection('alerts').deleteOne({
      _id: ObjectId.createFromHexString(alert_id),
      user_id: userId,
    });

    res.json({ message: 'Alert removed' });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
});

module.exports = router;
