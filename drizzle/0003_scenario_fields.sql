ALTER TABLE "scenarios" DROP COLUMN IF EXISTS "description";--> statement-breakpoint
ALTER TABLE "scenarios" ADD COLUMN IF NOT EXISTS "size" text;--> statement-breakpoint
ALTER TABLE "scenarios" ADD COLUMN IF NOT EXISTS "cover" text;--> statement-breakpoint
ALTER TABLE "scenarios" ADD COLUMN IF NOT EXISTS "interior" text;
