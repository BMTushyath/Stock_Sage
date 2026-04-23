require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB, closeDB } = require('./db/database');
const { config, validateSettings } = require('./config/config');
const AlertWorker = require('./services/alert_worker');

// Import routes
const authRoutes = require('./routes/auth');
const stockRoutes = require('./routes/stock');
const predictionRoutes = require('./routes/prediction');
const newsRoutes = require('./routes/news');
const watchlistRoutes = require('./routes/watchlist');
const focalRoutes = require('./routes/focal');
const alertsRoutes = require('./routes/alerts');
const chatRoutes = require('./routes/chat');
const simulationRoutes = require('./routes/simulation');

const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: '*',
    methods: ['*'],
    allowedHeaders: ['*'],
  })
);

// Routes
app.use('/auth', authRoutes);
app.use('/stock', stockRoutes);
app.use('/prediction', predictionRoutes);
app.use('/news', newsRoutes);
app.use('/watchlist', watchlistRoutes);
app.use('/focal', focalRoutes);
app.use('/alerts', alertsRoutes);
app.use('/chat', chatRoutes);
app.use('/simulation', simulationRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to StockSage AI API' });
});

// Start server
const PORT = config.PORT;

async function start() {
  try {
    // Validate settings
    validateSettings();

    // Connect to MongoDB
    await connectDB();

    // Start alert worker
    AlertWorker.startAlertWorker();
    console.log('✓ Alert worker started');

    // Start server
    app.listen(PORT, () => {
      console.log(`\n✓ Server running on http://localhost:${PORT}`);
      console.log(`  API Base URL: http://localhost:${PORT}\n`);
    });
  } catch (error) {
    console.error('❌ Error starting server:', error.message);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down...');
  await closeDB(); // ✅ FIXED
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down...');
  await closeDB(); // ✅ FIXED
  process.exit(0);
});

start();