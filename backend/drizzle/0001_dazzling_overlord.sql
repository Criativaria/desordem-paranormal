CREATE TABLE "element" (
	"id" integer PRIMARY KEY NOT NULL,
	"type" text,
	CONSTRAINT "element_id_unique" UNIQUE("id")
);
--> statement-breakpoint
CREATE TABLE "occultim" (
	"id" integer PRIMARY KEY NOT NULL,
	"type" text,
	CONSTRAINT "occultim_id_unique" UNIQUE("id")
);
--> statement-breakpoint
ALTER TABLE "page" ALTER COLUMN "element" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "page" ALTER COLUMN "element" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "page" ADD CONSTRAINT "page_occultism_element_pk" PRIMARY KEY("occultism","element");--> statement-breakpoint
ALTER TABLE "page" ADD COLUMN "occultism" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "page" ADD CONSTRAINT "page_occultism_occultim_id_fk" FOREIGN KEY ("occultism") REFERENCES "public"."occultim"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "page" ADD CONSTRAINT "page_element_element_id_fk" FOREIGN KEY ("element") REFERENCES "public"."element"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "page" DROP COLUMN "otherSide";--> statement-breakpoint
ALTER TABLE "page" DROP COLUMN "connection";