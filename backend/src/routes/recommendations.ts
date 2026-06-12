import { Router } from "express";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { getRecommendationsForUser } from "../services/recommendationService";

const router = Router();

router.get("/", requireAuth, (req: AuthRequest, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  return res.json({ recommendations: getRecommendationsForUser(req.user.id) });
});

export default router;
