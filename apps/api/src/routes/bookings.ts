import { Router } from "express";
import { db, events, bookings } from "@repo/database";
import { eq, sql } from "drizzle-orm";
import { calculatePrice } from "../lib/pricing.js";
import { getEnrichedEvent } from "../lib/event-utils.js";

const router = Router();

router.post("/", async (req, res) => {
  const { eventId, userEmail, quantity } = req.body;

  if (!eventId || !userEmail || !quantity || quantity <= 0) {
    return res.status(400).json({ error: "Invalid booking request" });
  }

  try {
    const result = await db.transaction(async (tx) => {
      const eventRows = await tx
        .select()
        .from(events)
        .where(eq(events.id, eventId))
        .for("update");

      const event = eventRows[0];

      if (!event) {
        throw new Error("Event not found");
      }

      const remainingTickets = event.totalTickets - event.bookedTickets;
      if (remainingTickets < quantity) {
        throw new Error("Not enough tickets available");
      }

      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      const lastHourBookings = await tx
        .select({ count: sql<number>`count(*)` })
        .from(bookings)
        .where(sql`event_id = ${event.id} AND created_at >= ${oneHourAgo.toISOString()}`);

      const bookingsInLastHour = Number(lastHourBookings[0]?.count || 0);
      
      const eventDate = new Date(event.date);
      const daysUntilEvent = Math.max(0, Math.ceil(
        (eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
      ));

      const remainingInventoryPercent = ((event.totalTickets - event.bookedTickets) / event.totalTickets) * 100;

      const { finalPrice } = calculatePrice(
        Number(event.basePrice),
        (event.pricingRules as any) || { timeWeight: 0.3, demandWeight: 0.4, inventoryWeight: 0.3 },
        {
          daysUntilEvent,
          bookingsInLastHour,
          remainingInventoryPercent,
        },
        Number(event.priceFloor),
        Number(event.priceCeiling)
      );

      const newBooking = await tx
        .insert(bookings)
        .values({
          eventId,
          userEmail,
          quantity,
          pricePaid: finalPrice.toString(),
        })
        .returning();

      await tx
        .update(events)
        .set({
          bookedTickets: event.bookedTickets + quantity,
          updatedAt: new Date(),
        })
        .where(eq(events.id, eventId));

      return newBooking[0];
    });

    res.status(201).json(result);
  } catch (error: any) {
    console.error("Booking Error:", error);
    if (error.message === "Not enough tickets available") {
      res.status(400).json({ error: error.message });
    } else if (error.message === "Event not found") {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: "Booking failed", details: error.message });
    }
  }
});

router.get("/", async (req, res) => {
  const { eventId, userEmail } = req.query;
  
  try {
    let query = db
      .select({
        id: bookings.id,
        eventId: bookings.eventId,
        userEmail: bookings.userEmail,
        quantity: bookings.quantity,
        pricePaid: bookings.pricePaid,
        createdAt: bookings.createdAt,
        event: {
          id: events.id,
          name: events.name,
          date: events.date,
          basePrice: events.basePrice,
          priceFloor: events.priceFloor,
          priceCeiling: events.priceCeiling,
          pricingRules: events.pricingRules,
          totalTickets: events.totalTickets,
          bookedTickets: events.bookedTickets
        }
      })
      .from(bookings)
      .leftJoin(events, eq(bookings.eventId, events.id));
    
    if (userEmail) {
      query = query.where(eq(bookings.userEmail, userEmail as string)) as any;
    }

    const rawBookings = await query;
    
    const enrichedBookings = await Promise.all(rawBookings.map(async (b) => {
      const event = b.event;
      if (!event) return b;

      const enrichedEvent = await getEnrichedEvent(event);

      return {
        ...b,
        event: enrichedEvent
      };
    }));

    res.json(enrichedBookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

export default router;
