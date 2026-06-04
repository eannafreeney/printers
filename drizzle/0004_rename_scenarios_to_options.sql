ALTER TYPE "scenario_status" RENAME TO "option_status";
--> statement-breakpoint
ALTER TABLE "scenarios" RENAME TO "options";
--> statement-breakpoint
ALTER TABLE "quotes" RENAME COLUMN "scenario_id" TO "option_id";
--> statement-breakpoint
ALTER TABLE "quotes" RENAME CONSTRAINT "quotes_scenario_printer_unique" TO "quotes_option_printer_unique";
--> statement-breakpoint
ALTER TABLE "quotes" RENAME CONSTRAINT "quotes_scenario_id_scenarios_id_fk" TO "quotes_option_id_options_id_fk";
--> statement-breakpoint
ALTER TABLE "options" RENAME CONSTRAINT "scenarios_project_id_projects_id_fk" TO "options_project_id_projects_id_fk";
