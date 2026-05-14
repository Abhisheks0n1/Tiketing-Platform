import { pgTable, uuid, text, timestamp, integer, decimal, jsonb } from "drizzle-orm/pg-core";

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  venue: text("venue").notNull(),
  date: timestamp("date").notNull(),
  totalTickets: integer("total_tickets").notNull(),
  bookedTickets: integer("booked_tickets").notNull().default(0),
  basePrice: decimal("base_price", { precision: 10, scale: 2 }).notNull(),
  priceFloor: decimal("price_floor", { precision: 10, scale: 2 }).notNull(),
  priceCeiling: decimal("price_ceiling", { precision: 10, scale: 2 }).notNull(),
  pricingRules: jsonb("pricing_rules").$type<{
    timeWeight: number;
    demandWeight: number;
    inventoryWeight: number;
  }>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: uuid("id").primaryKey().defaultRandom(),
  eventId: uuid("event_id")
    .references(() => events.id)
    .notNull(),
  userEmail: text("user_email").notNull(),
  quantity: integer("quantity").notNull(),
  pricePaid: decimal("price_paid", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
