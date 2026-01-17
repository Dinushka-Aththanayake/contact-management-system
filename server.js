// Load .env variables as early as possible
require('dotenv').config();

const express = require('express');
const errorHandler = require("./middleware/errorHandler");
const { connectToDatabase } = require('./config/dbConnection');
const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/contacts", require("./routes/contactRoutes.js"));
app.use("/api/users", require("./routes/userRoutes.js"));

// error handler should be registered after routes
app.use(errorHandler);

async function start() {
    try {
        // connect to DB first
        await connectToDatabase();
        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
        process.exit(1);
    }
}
start();
