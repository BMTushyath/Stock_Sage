const express = require('express');
const router = express.Router();
const AuthService = require('../services/auth');

router.post('/signup', async (req, res) => {
  try {
    const result = await AuthService.signup(req.body);
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const result = await AuthService.login(
      req.body.email,
      req.body.password
    );
    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;