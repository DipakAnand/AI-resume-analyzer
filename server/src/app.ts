import express from "express";
import cors from "cors";

import healthRoutes from "./routes/health.routes.js";

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/health", healthRoutes);

export default app;