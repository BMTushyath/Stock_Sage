# StockSage Backend - Node.js/Express

## API Endpoints

### Authentication
- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Stock Data
- `GET /stock/get-stock-price?symbol=AAPL` - Get current stock price
- `GET /stock/get-historical-data?symbol=AAPL&period=1mo` - Get historical data
- `GET /stock/get-info?symbol=AAPL` - Get stock information

### News
- `GET /news/get-news?symbol=AAPL` - Get news and sentiment
- `GET /news/bazaar-khabar` - Get general market news

### Predictions
- `GET /prediction/predict-full?symbol=AAPL` - Full prediction with sentiment
- `GET /prediction/top-predicted` - Top predicted stocks

### Watchlist (Auth Required)
- `POST /watchlist/add` - Add stock to watchlist
- `POST /watchlist/remove` - Remove stock from watchlist
- `GET /watchlist/get` - Get user's watchlist

### Alerts (Auth Required)
- `POST /alerts/create` - Create a price alert
- `GET /alerts/get` - Get user's alerts
- `DELETE /alerts/{alert_id}` - Delete an alert

### Chat
- `POST /chat/chat` - Chat with AI assistant

### Simulation
- `POST /simulation/backtest` - Run a backtesting simulation

### Local/Focal
- `GET /focal/focal` - Local focal endpoint

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example` and add your API keys:
```bash
cp .env.example .env
```

3. Start the server:
```bash
npm run dev  # Development with nodemon
npm start    # Production
```

## Environment Variables

- `MONGO_URI` - MongoDB connection string
- `OPENAI_API_KEY` - OpenAI API key for chat
- `GNEWS_API_KEY` - GNews API key for news
- `ALPHA_VANTAGE_API_KEY` - Alpha Vantage API key for stock data
- `JWT_SECRET` - JWT secret for authentication
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Features

✅ User Authentication (JWT)
✅ Real-time Stock Data
✅ Historical Data Analysis
✅ News Scraping & Sentiment Analysis
✅ AI Predictions with Confidence Scores
✅ Watchlist Management
✅ Price Alerts with Background Worker
✅ AI Chat Assistant
✅ Portfolio Simulation/Backtesting
✅ MongoDB Integration
