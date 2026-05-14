import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import express from "express";
import { db, events, bookings } from "@repo/database";
import { eq } from "drizzle-orm";
import eventRoutes from "../routes/events.js";
import bookingRoutes from "../routes/bookings.js";


const app = express();
app.use(express.json());
app.use("/events", eventRoutes);
app.use("/bookings", bookingRoutes);

describe("Concurrency Control", () => {
  it("prevents overbooking of last ticket", async () => {
    const eventName = `Concurrency Test ${Date.now()}`;
    const eventRes = await db.insert(events).values({
      name: eventName,
      venue: "Test Venue",
      date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
      totalTickets: 1,
      bookedTickets: 0,
      basePrice: "100.00",
      priceFloor: "80.00",
      priceCeiling: "200.00",
      pricingRules: {
        timeWeight: 1,
        demandWeight: 1,
        inventoryWeight: 1,
      },
    }).returning();

    const eventId = eventRes[0].id;

    const booking1 = request(app)
      .post("/bookings")
      .send({ eventId, userEmail: "user1@test.com", quantity: 1 });

    const booking2 = request(app)
      .post("/bookings")
      .send({ eventId, userEmail: "user2@test.com", quantity: 1 });

    const [res1, res2] = await Promise.all([booking1, booking2]);

    const statuses = [res1.status, res2.status];
    expect(statuses).toContain(201);
    expect(statuses).toContain(400);

    const errors = [res1.body.error, res2.body.error];
    expect(errors).toContain("Not enough tickets available");

    const finalEvent = await db.query.events.findFirst({
      where: eq(events.id, eventId),
    });
    expect(finalEvent?.bookedTickets).toBe(1);

    const bookingCount = await db.query.bookings.findMany({
      where: eq(bookings.eventId, eventId),
    });
    expect(bookingCount.length).toBe(1);
  });
});
