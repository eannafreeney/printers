ALTER TYPE "public"."quote_status" ADD VALUE 'chosen' BEFORE 'not_possible';--> statement-breakpoint
ALTER TABLE "quotes" ADD COLUMN "is_final" boolean DEFAULT false NOT NULL;