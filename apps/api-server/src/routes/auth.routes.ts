import { Router } from "express";
import { loginSchema } from "@mrp/shared-types";
import { authenticateUser } from "../services/auth.service.js";

export const authRoutes = Router();

authRoutes.post("/login", async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const result = await authenticateUser(input.email, input.password);
    if (!result) return res.status(401).json({ message: "Invalid email or password" });
    return res.json({ data: result });
  } catch (error) {
    return next(error);
  }
});
