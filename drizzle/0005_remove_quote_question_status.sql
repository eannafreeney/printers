UPDATE "quotes" SET "status" = 'requested' WHERE "status" = 'question';--> statement-breakpoint
ALTER TYPE "public"."quote_status" RENAME TO "quote_status_old";--> statement-breakpoint
CREATE TYPE "public"."quote_status" AS ENUM('requested', 'quoted', 'chosen', 'not_possible');--> statement-breakpoint
ALTER TABLE "quotes" ALTER COLUMN "status" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "quotes" ALTER COLUMN "status" TYPE "public"."quote_status" USING ("status"::text::"public"."quote_status");--> statement-breakpoint
DROP TYPE "public"."quote_status_old";--> statement-breakpoint
ALTER TABLE "quotes" ALTER COLUMN "status" SET DEFAULT 'requested';
