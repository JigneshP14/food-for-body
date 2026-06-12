import nodemailer from "nodemailer";
import twilio from "twilio";
import { env } from "../config/env";

const mailTransporter = env.smtpHost && env.smtpUser && env.smtpPass
  ? nodemailer.createTransport({ host: env.smtpHost, port: env.smtpPort, auth: { user: env.smtpUser, pass: env.smtpPass } })
  : null;

const smsClient = env.twilioAccountSid && env.twilioAuthToken
  ? twilio(env.twilioAccountSid, env.twilioAuthToken)
  : null;

export const sendAppointmentReminder = async (email: string, phone: string | undefined, message: string) => {
  if (mailTransporter) {
    await mailTransporter.sendMail({
      from: env.smtpUser,
      to: email,
      subject: "Food For Body Appointment Reminder",
      text: message
    });
  }

  if (smsClient && phone && env.twilioPhoneNumber) {
    await smsClient.messages.create({ body: message, from: env.twilioPhoneNumber, to: phone });
  }
};
