import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { requireRole } from "../middleware/rbac";
import { validateBody } from "../middleware/validate";
import { db } from "../store";
import { sanitizeText } from "../utils/security";

const router = Router();

const contentSchema = z.object({
  title: z.string().min(3),
  type: z.enum(["article", "recipe", "workout", "tip"]),
  body: z.string().min(20),
  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  published: z.boolean().default(false)
});

router.post("/", requireAuth, requireRole("coach", "admin"), validateBody(contentSchema), (req: AuthRequest, res) => {
  const item = {
    id: crypto.randomUUID(),
    authorId: req.user!.id,
    title: sanitizeText(req.body.title),
    type: req.body.type,
    body: sanitizeText(req.body.body),
    categories: req.body.categories,
    tags: req.body.tags,
    published: req.body.published,
    createdAt: new Date().toISOString()
  };
  db.content.push(item);
  return res.status(201).json({ content: item });
});

router.get("/", (req, res) => {
  const tag = req.query.tag as string | undefined;
  const category = req.query.category as string | undefined;

  const results = db.content.filter((item) => {
    if (tag && !item.tags.includes(tag)) return false;
    if (category && !item.categories.includes(category)) return false;
    return true;
  });

  return res.json({ content: results });
});

export default router;
