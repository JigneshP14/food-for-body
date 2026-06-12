import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import { db } from "../store";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/users", (_req, res) => res.json({ users: db.users }));
router.get("/content", (_req, res) => res.json({ content: db.content }));
router.get("/payments", (_req, res) => res.json({ payments: db.payments }));
router.get("/analytics", (_req, res) => {
  res.json({
    users: db.users.length,
    coaches: db.users.filter((u) => u.role === "coach").length,
    revenue: db.payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0),
    appointments: db.appointments.length
  });
});

export default router;
