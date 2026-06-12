import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "../store";
import { validateBody } from "../middleware/validate";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";

const router = Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(2),
  role: z.enum(["client", "coach", "admin"]).default("client")
});

router.post("/register", validateBody(registerSchema), async (req, res) => {
  const exists = db.users.some((user) => user.email === req.body.email);
  if (exists) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = {
    id: crypto.randomUUID(),
    email: req.body.email,
    fullName: req.body.fullName,
    role: req.body.role,
    passwordHash
  };
  db.users.push(user);

  const accessToken = signAccessToken(user.id, user.role);
  const refreshToken = signRefreshToken(user.id);
  db.refreshTokens.set(refreshToken, user.id);

  return res.status(201).json({ user: { id: user.id, email: user.email, role: user.role }, accessToken, refreshToken });
});

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(8) });

router.post("/login", validateBody(loginSchema), async (req, res) => {
  const user = db.users.find((item) => item.email === req.body.email);
  if (!user?.passwordHash || !(await bcrypt.compare(req.body.password, user.passwordHash))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const accessToken = signAccessToken(user.id, user.role);
  const refreshToken = signRefreshToken(user.id);
  db.refreshTokens.set(refreshToken, user.id);

  return res.json({ accessToken, refreshToken, user: { id: user.id, email: user.email, role: user.role } });
});

const oauthSchema = z.object({
  provider: z.enum(["google", "facebook"]),
  email: z.string().email(),
  fullName: z.string().min(2)
});

router.post("/oauth", validateBody(oauthSchema), (req, res) => {
  let user = db.users.find((item) => item.email === req.body.email);
  if (!user) {
    user = {
      id: crypto.randomUUID(),
      email: req.body.email,
      fullName: req.body.fullName,
      role: "client",
      oauthProvider: req.body.provider
    };
    db.users.push(user);
  }

  const accessToken = signAccessToken(user.id, user.role);
  const refreshToken = signRefreshToken(user.id);
  db.refreshTokens.set(refreshToken, user.id);

  return res.json({ accessToken, refreshToken, user });
});

router.post("/refresh", (req, res) => {
  const token = req.body.refreshToken as string | undefined;
  if (!token || !db.refreshTokens.has(token)) {
    return res.status(401).json({ message: "Invalid refresh token" });
  }

  try {
    const decoded = verifyRefreshToken(token);
    const user = db.users.find((item) => item.id === decoded.sub);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    const accessToken = signAccessToken(user.id, user.role);
    return res.json({ accessToken });
  } catch {
    return res.status(401).json({ message: "Refresh token expired" });
  }
});

export default router;
