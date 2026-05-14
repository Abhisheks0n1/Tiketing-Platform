import { db, bookings } from "@repo/database";
import { sql } from "drizzle-orm";
import { calculatePrice } from "./pricing.js";

export async function getEnrichedEvent(event: any) {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
  
  const lastHourBookings = await db
    .select({ count: sql<number>`count(*)` })
    .from(bookings)
    .where(sql`event_id = ${event.id} AND created_at >= ${oneHourAgo.toISOString()}`);

  const bookingsInLastHour = Number(lastHourBookings[0]?.count || 0);
  
  const eventDate = new Date(event.date);
  const daysUntilEvent = Math.max(0, Math.ceil(
    (eventDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  ));

  const remainingInventoryPercent = ((event.totalTickets - event.bookedTickets) / event.totalTickets) * 100;

  const { finalPrice, breakdown } = calculatePrice(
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

  return {
    ...event,
    currentPrice: finalPrice,
    remainingTickets: event.totalTickets - event.bookedTickets,
    breakdown
  };
}
