import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { logger } from "../lib/logger.js";

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ message: "Validation error", issues: error.flatten() });
  }
  logger.error({ error }, "unhandled error");
  return res.status(500).json({ message: "Internal server error" });
};
