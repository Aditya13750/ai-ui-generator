import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Config
import { connectDB } from "./config/database.js";
import { SERVER_CONFIG } from "./config/constants.js";

// Routes
import agentRoutes from "./routes/agentRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";

// Middleware
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();

// ==============================
// Middleware Setup
// ==============================
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// ==============================
// Database Connection
// ==============================
connectDB();

// ==============================
// Routes
// ==============================
app.use("/api/agent", agentRoutes);
app.use("/api/history", historyRoutes);

/**
 * Health Check Endpoint
 */
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString()
  });
});

// ==============================
// Error Handling
// ==============================
app.use(notFoundHandler);
app.use(errorHandler);

// ==============================
// Server Start
// ==============================
const PORT = SERVER_CONFIG.port;

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
  console.log(`Health Check: http://localhost:${PORT}/api/health`);
  console.log(`Environment: ${SERVER_CONFIG.nodeEnv}`);
});

