import postgres from "postgres";
import dotenv from "dotenv";
dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const sql = postgres(connectionString);

async function migrate() {
  console.log("Running manual migration...");
  
  await sql`
    CREATE TABLE IF NOT EXISTS "events" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "name" text NOT NULL,
      "description" text,
      "venue" text NOT NULL,
      "date" timestamp NOT NULL,
      "total_tickets" integer NOT NULL,
      "booked_tickets" integer DEFAULT 0 NOT NULL,
      "base_price" numeric(10, 2) NOT NULL,
      "price_floor" numeric(10, 2) NOT NULL,
      "price_ceiling" numeric(10, 2) NOT NULL,
      "pricing_rules" jsonb NOT NULL,
      "created_at" timestamp DEFAULT now() NOT NULL,
      "updated_at" timestamp DEFAULT now() NOT NULL
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS "bookings" (
      "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
      "event_id" uuid REFERENCES events(id) NOT NULL,
      "user_email" text NOT NULL,
      "quantity" integer NOT NULL,
      "price_paid" numeric(10, 2) NOT NULL,
      "created_at" timestamp DEFAULT now() NOT NULL
    );
  `;

  console.log("Migration complete!");
  process.exit(0);
}

migrate().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
