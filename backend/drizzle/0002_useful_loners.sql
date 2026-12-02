CREATE TABLE "occultism" (
	"id" integer PRIMARY KEY NOT NULL,
	"type" text,
	CONSTRAINT "occultism_id_unique" UNIQUE("id")
);
--> statement-breakpoint
ALTER TABLE "occultim" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "occultim" CASCADE;--> statement-breakpoint
ALTER TABLE "page" DROP CONSTRAINT "page_occultism_occultim_id_fk";
--> statement-breakpoint
ALTER TABLE "page" ALTER COLUMN "occultism" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "page" ALTER COLUMN "element" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "page" ADD CONSTRAINT "page_occultism_occultism_id_fk" FOREIGN KEY ("occultism") REFERENCES "public"."occultism"("id") ON DELETE cascade ON UPDATE no action;