import { Router } from "express";
import { db, events, bookings } from "@repo/database";
import { eq, sql } from "drizzle-orm";
import { calculatePrice } from "../lib/pricing.js";

import { getEnrichedEvent } from "../lib/event-utils.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const allEvents = await db.select().from(events);

    const eventsWithPrice = await Promise.all(
      allEvents.map((event) => getEnrichedEvent(event))
    );

    res.json(eventsWithPrice);
  } catch (error) {
    console.error("Error in GET /events:", error);
    res.status(500).json({ error: "Failed to fetch events", details: (error as Error).message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const eventId = req.params.id;
    const eventList = await db.select().from(events).where(eq(events.id, eventId));
    
    if (eventList.length === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    const event = eventList[0];
    const enrichedEvent = await getEnrichedEvent(event);
    res.json(enrichedEvent);
  } catch (error) {
    console.error(`Error in GET /events/${req.params.id}:`, error);
    res.status(500).json({ error: "Failed to fetch event detail" });
  }
});

router.post("/", async (req, res) => {
  const apiKey = req.headers["x-api-key"];
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const newEvent = await db.insert(events).values(req.body).returning();
    res.status(201).json(newEvent[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create event" });
  }
});

export default router;
