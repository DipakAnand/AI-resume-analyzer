import express from "express";
import cors from "cors";

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "AI Resume Analyzer API is running",
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

export default app;