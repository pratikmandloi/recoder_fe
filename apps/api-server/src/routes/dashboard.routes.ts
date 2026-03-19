import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { getDashboardSummary } from "../services/dashboard.service.js";

export const dashboardRoutes = Router();

dashboardRoutes.get("/summary", requireAuth, async (_req, res, next) => {
  try {
    const summary = await getDashboardSummary();
    return res.json({ data: summary });
  } catch (error) {
    return next(error);
  }
});
