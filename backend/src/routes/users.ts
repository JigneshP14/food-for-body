import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { db } from "../store";

const router = Router();

router.get("/me", requireAuth, (req: AuthRequest, res) => {
  const user = db.users.find((item) => item.id === req.user?.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.json({ user });
});

const profileSchema = z.object({
  fullName: z.string().min(2).optional(),
  preferences: z.record(z.string(), z.unknown()).optional(),
  healthGoals: z.record(z.string(), z.unknown()).optional()
});

router.put("/me", requireAuth, validateBody(profileSchema), (req: AuthRequest, res) => {
  const user = db.users.find((item) => item.id === req.user?.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  Object.assign(user, req.body);
  return res.json({ user });
});

export default router;
