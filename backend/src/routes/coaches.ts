import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { db } from "../store";

const router = Router();

router.get("/", (_req, res) => {
  const coaches = db.users.filter((user) => user.role === "coach");
  return res.json({ coaches });
});

router.get("/:id", (_req, res) => {
  const coach = db.users.find((user) => user.id === _req.params.id && user.role === "coach");
  if (!coach) {
    return res.status(404).json({ message: "Coach not found" });
  }
  return res.json({ coach });
});

router.get("/:id/availability", requireAuth, (req, res) => {
  const coachId = req.params.id as string;
  return res.json({ slots: db.availability.get(coachId) ?? [] });
});

router.put("/:id/availability", requireAuth, (req, res) => {
  const coachId = req.params.id as string;
  db.availability.set(coachId, req.body.slots ?? []);
  return res.json({ slots: db.availability.get(coachId) });
});

export default router;
