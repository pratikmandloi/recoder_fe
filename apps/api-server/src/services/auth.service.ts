import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env } from "../config/env.js";
import { UserModel } from "../models/User.js";

export const signAuthToken = (email: string, role: string) =>
  jwt.sign({ email, role }, env.JWT_SECRET, { expiresIn: "7d" });

export const authenticateUser = async (email: string, password: string) => {
  const user = (await UserModel.findOne({ email }).lean()) as any;
  if (!user) return null;
  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) return null;
  return {
    token: signAuthToken(user.email, user.role),
    user: {
      email: user.email,
      name: user.name,
      role: user.role,
    },
  };
};
