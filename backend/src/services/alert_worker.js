const schedule = require('node-schedule');
const { getDb } = require('../db/database');
const StockService = require('../services/stock');
const MLExplainer = require('../ml/explainer');
const { ObjectId } = require('mongodb');

class AlertWorker {
  static startAlertWorker() {
    // Run every 10 minutes
    schedule.scheduleJob('*/10 * * * *', async () => {
      try {
        console.log('Alert Worker: Checking alerts...');
        await this.checkAlerts();
      } catch (error) {
        console.error('Alert Worker Error:', error.message);
      }
    });
  }

  static async checkAlerts() {
    const db = getDb();
    const alerts = await db.collection('alerts').find({ triggered: false }).toArray();

    for (const alert of alerts) {
      const { symbol, condition, value } = alert;

      // Fetch current data
      const history = await StockService.getHistoricalData(symbol, '1mo');
      if (!history) continue;

      const df = MLExplainer.calculateIndicators(history);
      const last = df[df.length - 1];

      let triggered = false;

      if (condition === 'rsi_low' && last.RSI && last.RSI < value) {
        triggered = true;
      } else if (condition === 'rsi_high' && last.RSI && last.RSI > value) {
        triggered = true;
      } else if (
        condition === 'price_above_ma' &&
        last.close > last.SMA_20
      ) {
        triggered = true;
      }

      if (triggered) {
        console.log(`ALERT TRIGGERED for ${symbol} (${condition})`);
        await db.collection('alerts').updateOne(
          { _id: alert._id },
          {
            $set: {
              triggered: true,
              triggered_at: new Date().toISOString(),
            },
          }
        );
      }
    }
  }
}

module.exports = AlertWorker;
