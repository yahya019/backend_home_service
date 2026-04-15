const { MongoClient } = require('mongodb');

// const url = "mongodb+srv://fixit_2026:fixit_2026@cluster0.a8wtmbl.mongodb.net/?appName=Cluster0";
const url = "mongodb://fixit_2026:fixit_2026@ac-t8qnrno-shard-00-00.a8wtmbl.mongodb.net:27017,ac-t8qnrno-shard-00-01.a8wtmbl.mongodb.net:27017,ac-t8qnrno-shard-00-02.a8wtmbl.mongodb.net:27017/?ssl=true&replicaSet=atlas-wpnfa5-shard-0&authSource=admin&appName=Cluster0";
const client = new MongoClient(url);

let db;

async function connectDB() {
    try {
        await client.connect();
        db = client.db("HomeServiceDB");
        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}

// 🔥 Reuse connection
function getCollection(collectionName) {
    if (!db) {
        throw new Error("Database not initialized. Call connectDB first.");
    }
    return db.collection(collectionName);
}

module.exports = {
    connectDB,
    getCollection
};