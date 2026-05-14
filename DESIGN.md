# Technical Design - TicketFlow

This document outlines the architectural decisions and implementation details for the TicketFlow platform.

## Pricing Logic

The platform uses a weighted factor model to adjust ticket prices in real-time. The goal is to balance revenue optimization with fair market accessibility.

The formula used is:
`currentPrice = basePrice * (1 + sum(weightedAdjustments))`

Three primary factors are considered:
1. **Time-to-Event**: Prices increase as the event date approaches (e.g., +20% within 7 days, +50% for last-day bookings).
2. **Demand Velocity**: Monitors booking volume in the recent 60-minute window. If velocity exceeds a threshold, a demand-based multiplier is applied.
3. **Inventory Scarcity**: Triggers an increase when the remaining pool of tickets drops below 20% of capacity.

Each factor has a configurable `weight` (0.0 to 1.0) stored in the event's metadata. The final price is always clamped between the `priceFloor` and `priceCeiling` to prevent extreme fluctuations.

## Concurrency and Data Integrity

To prevent overselling—especially during high-traffic "drop" events—the system implements **PostgreSQL row-level locking**.

During the booking transaction:
1. A database transaction is opened.
2. The event record is fetched using a `FOR UPDATE` lock. This prevents other simultaneous transactions from reading or modifying the record until the current one completes.
3. We verify if `bookedTickets + requestedQuantity <= totalTickets`.
4. If the check passes, the booking record is created, the inventory is updated, and the transaction is committed.
5. If it fails, the transaction is rolled back and the user receives an "Out of Stock" notification.

This ensures ACID compliance and 100% accuracy in ticket allocation.

## Architecture

The project is structured as a **Turborepo** monorepo:
- **`apps/web`**: Next.js 15 frontend utilizing App Router and Server Components for optimal performance.
- **`apps/api`**: Express.js backend providing a RESTful interface for the frontend and administrative tasks.
- **`packages/database`**: Shared package containing Drizzle ORM schemas and the database client configuration.

## Development Trade-offs

- **Polling**: Real-time price updates are handled via 30-second client-side polling. While WebSockets would provide "instant" updates, polling was chosen for its simplicity and reduced server overhead for this initial version.
- **Transactional Locking**: Using `FOR UPDATE` locks is highly reliable but can lead to lock contention under extreme load. For a larger production system, I would consider moving to a queue-based reservation system (e.g., using Redis).
