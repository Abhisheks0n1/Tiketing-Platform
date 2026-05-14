import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { sql } from "drizzle-orm";
import { db, events } from "@repo/database";
import eventRoutes from "./routes/events.js";
import bookingRoutes from "./routes/bookings.js";
import analyticsRoutes from "./routes/analytics.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));


app.use("/events", eventRoutes);
app.use("/bookings", bookingRoutes);
app.use("/analytics", analyticsRoutes);

app.post("/seed", async (req, res) => {
  try {
    await db.delete(bookings);
    await db.delete(events);

    const sampleEvents = [
      {
        name: "Neon Nights Music Festival",
        description: "A 48-hour immersive electronic music experience with world-class light shows and international DJs.",
        venue: "Cyber Arena, Mumbai",
        date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
        totalTickets: 250,
        bookedTickets: 45,
        basePrice: "4500.00",
        priceFloor: "3500.00",
        priceCeiling: "9500.00",
        pricingRules: { timeWeight: 0.4, demandWeight: 0.3, inventoryWeight: 0.3 },
      },
      {
        name: "Global Tech Summit 2024",
        description: "Join industry leaders for the definitive conference on AI, Quantum Computing, and Sustainable Tech.",
        venue: "Innovation Hub, Bangalore",
        date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        totalTickets: 100,
        bookedTickets: 85,
        basePrice: "8500.00",
        priceFloor: "7500.00",
        priceCeiling: "25000.00",
        pricingRules: { timeWeight: 0.5, demandWeight: 0.2, inventoryWeight: 0.3 },
      },
      {
        name: "Gourmet Street Food Expo",
        description: "Taste the finest street delicacies from across the globe in one vibrant location.",
        venue: "Heritage Grounds, Delhi",
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        totalTickets: 500,
        bookedTickets: 490,
        basePrice: "800.00",
        priceFloor: "500.00",
        priceCeiling: "2500.00",
        pricingRules: { timeWeight: 0.3, demandWeight: 0.3, inventoryWeight: 0.4 },
      }
    ];

    for (const event of sampleEvents) {
      await db.insert(events).values(event as any);
    }

    res.json({ message: "Database re-seeded successfully with fresh sample data." });
  } catch (error) {
    console.error("Seed failed:", error);
    res.status(500).json({ error: "Seed failed", details: (error as Error).message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
