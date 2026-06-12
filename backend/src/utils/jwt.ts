import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const signAccessToken = (userId: string, role: string) =>
  jwt.sign({ sub: userId, role }, env.jwtSecret, { expiresIn: env.jwtExpiresIn as jwt.SignOptions["expiresIn"] });

export const signRefreshToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.jwtRefreshSecret, { expiresIn: env.jwtRefreshExpiresIn as jwt.SignOptions["expiresIn"] });

export const verifyAccessToken = (token: string) =>
  jwt.verify(token, env.jwtSecret) as { sub: string; role: string };

export const verifyRefreshToken = (token: string) =>
  jwt.verify(token, env.jwtRefreshSecret) as { sub: string };
