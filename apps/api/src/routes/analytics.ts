import { Router } from "express";
import { db, events, bookings } from "@repo/database";
import { eq, sql } from "drizzle-orm";

const router = Router();

router.get("/events/:id", async (req, res) => {
  try {
    const eventId = req.params.id;
    const eventList = await db.select().from(events).where(eq(events.id, eventId));
    
    if (eventList.length === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    const event = eventList[0];

    const stats = await db
      .select({
        totalSold: sql<number>`sum(quantity)`,
        totalRevenue: sql<number>`sum(quantity * price_paid)`,
        avgPrice: sql<number>`avg(price_paid)`,
      })
      .from(bookings)
      .where(eq(bookings.eventId, eventId));

    res.json({
      eventName: event.name,
      totalSold: Number(stats[0]?.totalSold || 0),
      totalRevenue: Number(stats[0]?.totalRevenue || 0),
      avgPrice: Number(stats[0]?.avgPrice || 0),
      remaining: event.totalTickets - event.bookedTickets,
    });
  } catch (error) {
    console.error("Analytics Error:", error);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const stats = await db
      .select({
        totalBookings: sql<number>`count(*)`,
        totalTicketsSold: sql<number>`sum(quantity)`,
        totalRevenue: sql<number>`sum(quantity * price_paid)`,
      })
      .from(bookings);

    const eventCount = await db.select({ count: sql<number>`count(*)` }).from(events);

    res.json({
      totalEvents: Number(eventCount[0]?.count || 0),
      totalBookings: Number(stats[0]?.totalBookings || 0),
      totalTicketsSold: Number(stats[0]?.totalTicketsSold || 0),
      totalRevenue: Number(stats[0]?.totalRevenue || 0),
    });
  } catch (error) {
    console.error("Summary Error:", error);
    res.status(500).json({ error: "Failed to fetch summary" });
  }
});

export default router;
