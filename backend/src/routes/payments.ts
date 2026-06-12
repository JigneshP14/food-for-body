import { Router } from "express";
import Razorpay from "razorpay";
import { z } from "zod";
import { env } from "../config/env";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { db } from "../store";

const router = Router();

const razorpay = env.razorpayKeyId && env.razorpayKeySecret
  ? new Razorpay({ key_id: env.razorpayKeyId, key_secret: env.razorpayKeySecret })
  : null;

const paymentSchema = z.object({
  amount: z.number().positive(),
  packageName: z.string().min(3)
});

router.post("/create-order", requireAuth, validateBody(paymentSchema), async (req: AuthRequest, res) => {
  let providerOrderId: string;
  if (razorpay) {
    const order = await razorpay.orders.create({
      amount: Math.round(req.body.amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    });
    providerOrderId = order.id;
  } else {
    providerOrderId = `demo_order_${Date.now()}`;
  }

  const payment = {
    id: crypto.randomUUID(),
    userId: req.user!.id,
    amount: req.body.amount,
    currency: "INR" as const,
    packageName: req.body.packageName,
    status: "created" as const,
    providerOrderId,
    invoiceNumber: `INV-${Date.now()}`
  };

  db.payments.push(payment);
  return res.status(201).json({ payment });
});

router.get("/history", requireAuth, (req: AuthRequest, res) => {
  return res.json({ payments: db.payments.filter((item) => item.userId === req.user!.id) });
});

export default router;
