CREATE TABLE orders (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  items TEXT NOT NULL,
  total REAL NOT NULL,
  fulfillment TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX orders_created ON orders(created_at DESC);
--> statement-breakpoint
CREATE TABLE votes (
  client_id TEXT PRIMARY KEY,
  dish TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
);
--> statement-breakpoint
CREATE INDEX votes_dish ON votes(dish);
--> statement-breakpoint
CREATE TABLE rate_limits (
  key TEXT PRIMARY KEY,
  bucket INTEGER NOT NULL,
  count INTEGER NOT NULL
);
