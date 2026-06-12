import { Appointment, ChatMessage, ContentItem, HealthMetric, Payment, User } from "./types";

export const db = {
  users: [] as User[],
  refreshTokens: new Map<string, string>(),
  content: [] as ContentItem[],
  appointments: [] as Appointment[],
  availability: new Map<string, string[]>(),
  messages: [] as ChatMessage[],
  payments: [] as Payment[],
  metrics: [] as HealthMetric[],
  goals: [] as Array<{ id: string; userId: string; title: string; targetValue?: number; unit?: string; status: string }>
};
