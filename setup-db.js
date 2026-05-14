const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Read DATABASE_URL from .env
const envPath = path.join(__dirname, 'apps/api/.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const match = envContent.match(/DATABASE_URL="(.+)"/);
if (!match) {
  console.error("Could not find DATABASE_URL in .env");
  process.exit(1);
}
const dbUrl = match[1];

console.log("Setting up database schema...");

const setupScript = `
const postgres = require('postgres');
const sql = postgres('${dbUrl}');

async function run() {
  console.log("Creating tables...");
  await sql.unsafe('CREATE TABLE IF NOT EXISTS events (id uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, name text NOT NULL, description text, venue text NOT NULL, date timestamp NOT NULL, total_tickets integer NOT NULL, booked_tickets integer DEFAULT 0 NOT NULL, base_price numeric(10, 2) NOT NULL, price_floor numeric(10, 2) NOT NULL, price_ceiling numeric(10, 2) NOT NULL, pricing_rules jsonb NOT NULL, created_at timestamp DEFAULT now() NOT NULL, updated_at timestamp DEFAULT now() NOT NULL)');
  await sql.unsafe('CREATE TABLE IF NOT EXISTS bookings (id uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL, event_id uuid REFERENCES events(id) NOT NULL, user_email text NOT NULL, quantity integer NOT NULL, price_paid numeric(10, 2) NOT NULL, created_at timestamp DEFAULT now() NOT NULL)');
  
  console.log("Seeding data...");
  const events = [
    {
      name: 'Rock Concert 2024',
      description: 'An amazing rock concert featuring top bands.',
      venue: 'Madison Square Garden',
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      total_tickets: 100,
      booked_tickets: 0,
      base_price: 100.00,
      price_floor: 80.00,
      price_ceiling: 250.00,
      pricing_rules: JSON.stringify({ timeWeight: 0.4, demandWeight: 0.3, inventoryWeight: 0.3 })
    },
    {
      name: 'Tech Conference',
      description: 'The biggest tech conference of the year.',
      venue: 'Convention Center',
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      total_tickets: 50,
      booked_tickets: 40,
      base_price: 200.00,
      price_floor: 150.00,
      price_ceiling: 500.00,
      pricing_rules: JSON.stringify({ timeWeight: 0.5, demandWeight: 0.2, inventoryWeight: 0.3 })
    }
  ];

  for (const event of events) {
    await sql.unsafe('INSERT INTO events (name, description, venue, date, total_tickets, booked_tickets, base_price, price_floor, price_ceiling, pricing_rules) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)', [event.name, event.description, event.venue, event.date, event.total_tickets, event.booked_tickets, event.base_price, event.price_floor, event.price_ceiling, event.pricing_rules]);
  }
  
  console.log("Database setup complete!");
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
`;

fs.writeFileSync('temp-setup.js', setupScript);

try {
  execSync('node temp-setup.js', { stdio: 'inherit' });
} catch (err) {
  console.error("Setup failed");
}
