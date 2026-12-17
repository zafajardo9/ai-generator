ALTER TABLE "generation" ADD COLUMN "attempts" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "generation" ADD COLUMN "claim_id" uuid;--> statement-breakpoint
ALTER TABLE "generation" ADD COLUMN "next_attempt_at" timestamp with time zone;