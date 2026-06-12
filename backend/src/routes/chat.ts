import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { db } from "../store";
import { sanitizeText } from "../utils/security";

const router = Router();

const messageSchema = z.object({ receiverId: z.string().min(5), message: z.string().min(1).max(1000) });

router.post("/messages", requireAuth, validateBody(messageSchema), (req: AuthRequest, res) => {
  const message = {
    id: crypto.randomUUID(),
    senderId: req.user!.id,
    receiverId: req.body.receiverId,
    message: sanitizeText(req.body.message),
    createdAt: new Date().toISOString()
  };
  db.messages.push(message);
  return res.status(201).json({ message });
});

router.get("/messages", requireAuth, (req: AuthRequest, res) => {
  const search = (req.query.search as string | undefined)?.toLowerCase();
  const messages = db.messages.filter((msg) =>
    (msg.senderId === req.user!.id || msg.receiverId === req.user!.id) &&
    (!search || msg.message.toLowerCase().includes(search))
  );

  return res.json({ messages });
});

export default router;
