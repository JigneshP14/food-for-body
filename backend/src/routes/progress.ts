import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { db } from "../store";

const router = Router();

const metricSchema = z.object({
  weightKg: z.number().positive().optional(),
  calories: z.number().int().positive().optional(),
  activityMin: z.number().int().positive().optional(),
  notes: z.string().optional()
});

router.post("/metrics", requireAuth, validateBody(metricSchema), (req: AuthRequest, res) => {
  const metric = {
    id: crypto.randomUUID(),
    userId: req.user!.id,
    ...req.body,
    loggedAt: new Date().toISOString()
  };
  db.metrics.push(metric);
  return res.status(201).json({ metric });
});

router.get("/metrics", requireAuth, (req: AuthRequest, res) => {
  const metrics = db.metrics.filter((item) => item.userId === req.user!.id);
  return res.json({ metrics });
});

const goalSchema = z.object({
  title: z.string().min(3),
  targetValue: z.number().optional(),
  unit: z.string().optional()
});

router.post("/goals", requireAuth, validateBody(goalSchema), (req: AuthRequest, res) => {
  const goal = {
    id: crypto.randomUUID(),
    userId: req.user!.id,
    title: req.body.title,
    targetValue: req.body.targetValue,
    unit: req.body.unit,
    status: "active"
  };
  db.goals.push(goal);
  return res.status(201).json({ goal });
});

router.get("/summary", requireAuth, (req: AuthRequest, res) => {
  const metrics = db.metrics.filter((item) => item.userId === req.user!.id);
  const avgWeight = metrics.length
    ? metrics.reduce((sum, item) => sum + (item.weightKg ?? 0), 0) / metrics.length
    : null;

  return res.json({
    metricsCount: metrics.length,
    avgWeight,
    goals: db.goals.filter((goal) => goal.userId === req.user!.id)
  });
});

export default router;
