import { db } from "./index.js";
import { events } from "./schema.js";

async function seed() {
  console.log("Seeding database...");

  const sampleEvents = [
    {
      name: "Rock Concert 2024",
      description: "An amazing rock concert featuring top bands.",
      venue: "Madison Square Garden",
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      totalTickets: 100,
      bookedTickets: 0,
      basePrice: "2500.00",
      priceFloor: "2000.00",
      priceCeiling: "7500.00",
      pricingRules: {
        timeWeight: 0.4,
        demandWeight: 0.3,
        inventoryWeight: 0.3,
      },
    },
    {
      name: "Tech Conference",
      description: "The biggest tech conference of the year.",
      venue: "Convention Center",
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), 
      totalTickets: 50,
      bookedTickets: 40,
      basePrice: "5000.00",
      priceFloor: "4500.00",
      priceCeiling: "15000.00",
      pricingRules: {
        timeWeight: 0.5,
        demandWeight: 0.2,
        inventoryWeight: 0.3,
      },
    },
    {
      name: "Local Fair",
      description: "A fun local fair for the whole family.",
      venue: "City Park",
      date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), 
      totalTickets: 200,
      bookedTickets: 190, 
      basePrice: "500.00",
      priceFloor: "300.00",
      priceCeiling: "1200.00",
      pricingRules: {
        timeWeight: 0.3,
        demandWeight: 0.3,
        inventoryWeight: 0.4,
      },
    },
  ];

  for (const event of sampleEvents) {
    await db.insert(events).values(event as any);
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
