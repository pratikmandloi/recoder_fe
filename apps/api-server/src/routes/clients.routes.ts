import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { ClientModel } from "../models/Client.js";

export const clientRoutes = Router();

clientRoutes.get("/", requireAuth, async (_req, res, next) => {
  try {
    const clients = await ClientModel.find().sort({ createdAt: -1 }).lean();
    return res.json({ data: clients });
  } catch (error) {
    return next(error);
  }
});

clientRoutes.post("/", requireAuth, async (req, res, next) => {
  try {
    const { name, contactEmail, notes } = req.body as { name: string; contactEmail?: string; notes?: string };
    const client = await ClientModel.create({ name, contactEmail, notes });
    return res.status(201).json({ data: client });
  } catch (error) {
    return next(error);
  }
});
