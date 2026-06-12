import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { db } from "../src/store";

describe("auth flow", () => {
  beforeEach(() => {
    db.users.length = 0;
    db.content.length = 0;
    db.appointments.length = 0;
    db.messages.length = 0;
    db.payments.length = 0;
    db.metrics.length = 0;
    db.goals.length = 0;
    db.refreshTokens.clear();
  });

  it("registers and returns tokens", async () => {
    const app = createApp();

    const response = await request(app)
      .post("/api/auth/register")
      .send({ email: "test@example.com", password: "StrongPass1", fullName: "Test User", role: "client" })
      .expect(201);

    expect(response.body.accessToken).toBeTruthy();
    expect(response.body.refreshToken).toBeTruthy();
  });

  it("allows profile fetch with bearer token", async () => {
    const app = createApp();

    const registerRes = await request(app)
      .post("/api/auth/register")
      .send({ email: "profile@example.com", password: "StrongPass1", fullName: "Profile User", role: "client" });

    const token = registerRes.body.accessToken;

    const meRes = await request(app)
      .get("/api/users/me")
      .set("Authorization", "Bearer " + token)
      .expect(200);

    expect(meRes.body.user.email).toBe("profile@example.com");
  });
});
