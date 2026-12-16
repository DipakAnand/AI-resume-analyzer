import express from "express";
import cors from "cors";
import multer from "multer";

import healthRoutes from "./routes/health.routes.js";
import resumeRoutes from "./routes/resume.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/resume", resumeRoutes);

// Basic upload error handling
const uploadErrorHandler: express.ErrorRequestHandler =
  (err, req, res, next) => {

    if (err instanceof multer.MulterError) {
      const status =
        err.code === "LIMIT_FILE_SIZE" ? 413 : 400;

      res.status(status).json({
        success: false,
        message:
          err.code === "LIMIT_FILE_SIZE"
            ? "File size must not exceed 5 MiB"
            : "Invalid file upload",
        code: err.code
      });

      return;
    }

    next(err);
  };

app.use(uploadErrorHandler);

export default app;