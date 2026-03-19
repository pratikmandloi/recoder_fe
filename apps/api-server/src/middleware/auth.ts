import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export interface AuthedRequest extends Request {
  user?: { email: string; role: string };
}

export const requireAuth = (req: AuthedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const token = authHeader.replace("Bearer ", "");

  if (token === env.ADMIN_API_TOKEN) {
    req.user = { email: env.ADMIN_EMAIL, role: "system" };
    return next();
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as { email: string; role: string };
    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};
