CREATE TABLE poll_votes (
  poll_id TEXT NOT NULL,
  client_id TEXT NOT NULL,
  choice INTEGER NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (poll_id, client_id)
);
--> statement-breakpoint
CREATE INDEX poll_votes_choice ON poll_votes(poll_id, choice);
