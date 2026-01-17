const mongoose = require('mongoose');

const connectToDatabase = async () => {
    try {
        const connectionString = process.env.CONNECTION_STRING || "mongodb+srv://admin:admin@dinushkacluster.zp9qoca.mongodb.net/contactsDB?retryWrites=true&w=majority&appName=DinushkaCluster";

        await mongoose.connect(connectionString);

        console.log("✅ MongoDB connected successfully");
        console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
        console.log(`🌐 Host: ${mongoose.connection.host}`);
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error);
        process.exit(1);
    }
};

module.exports = { connectToDatabase };

