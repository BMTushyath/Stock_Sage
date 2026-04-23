const jwt = require('jsonwebtoken');
const { config } = require('../config/config');

function verifyToken(token) {
  try {
    const payload = jwt.verify(token, config.JWT_SECRET, {
      algorithms: [config.JWT_ALGORITHM],
    });
    return payload;
  } catch (error) {
    return null;
  }
}

function createAccessToken(data) {
  const payload = { ...data };
  const expiresIn = config.ACCESS_TOKEN_EXPIRE_MINUTES * 60; // Convert to seconds
  
  return jwt.sign(payload, config.JWT_SECRET, {
    algorithm: config.JWT_ALGORITHM,
    expiresIn,
  });
}

// Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ detail: 'No token provided' });
  }

  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ detail: 'Invalid or expired token' });
  }

  req.user = payload;
  next();
}

module.exports = {
  verifyToken,
  createAccessToken,
  authenticateToken,
};
