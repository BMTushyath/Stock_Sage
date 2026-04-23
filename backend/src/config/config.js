require('dotenv').config();

const config = {
  // Environment
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,

  // Database
  MONGO_URI: process.env.MONGO_URI || '',

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || 'stocksage_secret_key_123',
  JWT_ALGORITHM: 'HS256',
  ACCESS_TOKEN_EXPIRE_MINUTES: 60 * 24 * 7, // 7 days

  // External APIs (optional for now)
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || '',
  GNEWS_API_KEY: process.env.GNEWS_API_KEY || '',
  ALPHA_VANTAGE_API_KEY: process.env.ALPHA_VANTAGE_API_KEY || '',
};

// ✅ FIXED: Only validate required core settings
function validateSettings() {
  if (!config.MONGO_URI) {
    throw new Error('CRITICAL ERROR: MONGO_URI is required');
  }

  console.log('✓ Environment variables loaded successfully');
}

module.exports = { config, validateSettings };