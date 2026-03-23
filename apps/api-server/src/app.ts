import express from "express";
import cors from "cors";
import morgan from "morgan";
import { authRoutes } from "./routes/auth.routes.js";
import { meetingRoutes } from "./routes/meetings.routes.js";
import { jobRoutes } from "./routes/jobs.routes.js";
import { recordingRoutes } from "./routes/recordings.routes.js";
import { logRoutes } from "./routes/logs.routes.js";
import { dashboardRoutes } from "./routes/dashboard.routes.js";
import { healthRoutes } from "./routes/health.routes.js";
import { workerRoutes } from "./routes/workers.routes.js";
import { clientRoutes } from "./routes/clients.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

export const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(morgan("dev"));

app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/clients", clientRoutes);
app.use("/meetings", meetingRoutes);
app.use("/jobs", jobRoutes);
app.use("/recordings", recordingRoutes);
app.use("/logs", logRoutes);
app.use("/workers", workerRoutes);

import path from "node:path";

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use(errorHandler);
