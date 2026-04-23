require('dotenv').config();
const { MongoClient, ObjectId } = require('mongodb');

const uri = process.env.MONGO_URI;

if (!uri) {
    console.error("❌ MONGO_URI not found in .env file");
    process.exit(1);
}

let client;
let db;

async function connectDB() {
    try {
        client = new MongoClient(uri);

        await client.connect();

        db = client.db("stocksage_db"); // your database name

        console.log("✅ MongoDB Connected Successfully");

        return db;
    } catch (error) {
        console.error("❌ MongoDB Connection Error:", error.message);
        process.exit(1);
    }
}

// Getter function to use DB anywhere
function getDB() {
    if (!db) {
        throw new Error("❌ Database not initialized. Call connectDB() first.");
    }
    return db;
}

// Optional: Close connection (useful for shutdown)
async function closeDB() {
    if (client) {
        await client.close();
        console.log("🔌 MongoDB Connection Closed");
    }
}

module.exports = {
    connectDB,
    getDB,
    getDb: getDB,
    closeDB,
    ObjectId,
};
