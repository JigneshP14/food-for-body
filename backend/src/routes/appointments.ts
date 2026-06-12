import { Router } from "express";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { db } from "../store";
import { calendarService } from "../services/calendarService";
import { sendAppointmentReminder } from "../services/notificationService";

const router = Router();

const appointmentSchema = z.object({
  coachId: z.string().min(5),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  notes: z.string().optional(),
  calendarProvider: z.enum(["google", "outlook"]).default("google")
});

router.post("/", requireAuth, validateBody(appointmentSchema), async (req: AuthRequest, res) => {
  const appointment = {
    id: crypto.randomUUID(),
    clientId: req.user!.id,
    coachId: req.body.coachId,
    startTime: req.body.startTime,
    endTime: req.body.endTime,
    notes: req.body.notes,
    status: "scheduled" as const
  };
  db.appointments.push(appointment);

  const calendarEvent = await calendarService.createEvent(req.body.calendarProvider, appointment.id);
  const user = db.users.find((item) => item.id === req.user!.id);
  if (user) {
    await sendAppointmentReminder(user.email, undefined, `Reminder: Appointment ${appointment.id} is scheduled.`);
  }

  return res.status(201).json({ appointment, calendarEvent });
});

router.get("/", requireAuth, (req: AuthRequest, res) => {
  const appointments = db.appointments.filter((item) => item.clientId === req.user!.id || item.coachId === req.user!.id);
  return res.json({ appointments });
});

export default router;
