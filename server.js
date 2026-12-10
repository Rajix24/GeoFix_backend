import "dotenv/config";
import mongoose from "mongoose";
import app from "./src/app.js";

const port = process.env.BACKEND_PORT || 3000

async function startServer() {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL is not configured");
        }

        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to MongoDB");

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Failed to start application:', error);
        process.exit(1);
    }
}

startServer();
