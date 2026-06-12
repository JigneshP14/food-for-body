export type UserRole = "client" | "coach" | "admin";

export interface User {
  id: string;
  email: string;
  passwordHash?: string;
  fullName: string;
  role: UserRole;
  preferences?: Record<string, unknown>;
  healthGoals?: Record<string, unknown>;
  oauthProvider?: "google" | "facebook";
}

export interface ContentItem {
  id: string;
  authorId: string;
  title: string;
  type: "article" | "recipe" | "workout" | "tip";
  body: string;
  categories: string[];
  tags: string[];
  published: boolean;
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  coachId: string;
  startTime: string;
  endTime: string;
  status: "scheduled" | "completed" | "cancelled";
  notes?: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: "INR";
  packageName: string;
  status: "created" | "paid" | "failed";
  providerOrderId?: string;
  invoiceNumber: string;
}

export interface HealthMetric {
  id: string;
  userId: string;
  weightKg?: number;
  calories?: number;
  activityMin?: number;
  notes?: string;
  loggedAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
}
