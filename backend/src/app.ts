import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { Server } from "socket.io";
import http from "http";
import { env } from "./config/env";
import authRoutes from "./routes/auth";
import userRoutes from "./routes/users";
import coachRoutes from "./routes/coaches";
import contentRoutes from "./routes/content";
import appointmentRoutes from "./routes/appointments";
import chatRoutes from "./routes/chat";
import paymentRoutes from "./routes/payments";
import progressRoutes from "./routes/progress";
import recommendationRoutes from "./routes/recommendations";
import adminRoutes from "./routes/admin";
import { db } from "./store";
import { sanitizeText } from "./utils/security";

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin, credentials: true }));
  app.use(express.json({ limit: "1mb" }));
  app.use(cookieParser());
  app.use(morgan("dev"));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 250 }));

  app.get("/health", (_req, res) => res.json({ status: "ok", service: "Food For Body API" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/coaches", coachRoutes);
  app.use("/api/content", contentRoutes);
  app.use("/api/appointments", appointmentRoutes);
  app.use("/api/chat", chatRoutes);
  app.use("/api/payments", paymentRoutes);
  app.use("/api/progress", progressRoutes);
  app.use("/api/recommendations", recommendationRoutes);
  app.use("/api/admin", adminRoutes);

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    return res.status(500).json({ message: "Internal server error", error: sanitizeText(err.message) });
  });

  return app;
};

export const createServer = () => {
  const app = createApp();
  const server = http.createServer(app);

  const io = new Server(server, { cors: { origin: env.corsOrigin } });

  io.on("connection", (socket) => {
    socket.on("chat:send", (payload: { senderId: string; receiverId: string; message: string }) => {
      const message = {
        id: crypto.randomUUID(),
        senderId: payload.senderId,
        receiverId: payload.receiverId,
        message: sanitizeText(payload.message),
        createdAt: new Date().toISOString()
      };
      db.messages.push(message);
      io.emit("chat:new", message);
    });
  });

  return { app, server, io };
};
