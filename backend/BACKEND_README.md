# Node.js Backend - StockSage

This is the Node.js/Express backend for StockSage AI, a professional stock market analysis platform.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (jsonwebtoken)
- **API Security**: bcryptjs for password hashing
- **External APIs**: 
  - OpenAI for AI chat
  - GNews for news scraping
  - Alpha Vantage for stock data
- **ML Libraries**: natural (sentiment analysis)
- **Task Scheduling**: node-schedule for background alerts

## Project Structure

```
src/
  ├── config/          # Configuration files
  ├── db/              # Database connection
  ├── middleware/      # Express middleware
  ├── routes/          # API routes
  ├── services/        # Business logic services
  ├── ml/              # ML models and predictions
  ├── utils/           # Utility functions
  └── server.js        # Main server file
```

## Installation & Setup

```bash
# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env

# Start development server
npm run dev

# Start production server
npm start
```

## API Documentation

See [README.md](./README.md) for complete API documentation.

## Features

- ✅ User authentication with JWT
- ✅ Real-time stock price updates
- ✅ Historical data analysis
- ✅ News aggregation with sentiment analysis
- ✅ AI-powered price predictions
- ✅ Watchlist management
- ✅ Automated price alerts
- ✅ AI chat assistant
- ✅ Portfolio backtesting
- ✅ Background worker for alert processing

## Environment Variables

All required environment variables must be set in `.env` file. See `.env.example` for reference.
