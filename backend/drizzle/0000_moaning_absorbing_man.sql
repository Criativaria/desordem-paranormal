CREATE TABLE "connections" (
	"originPage" integer NOT NULL,
	"targetPage" integer NOT NULL,
	CONSTRAINT "connections_originPage_targetPage_pk" PRIMARY KEY("originPage","targetPage")
);
--> statement-breakpoint
CREATE TABLE "page" (
	"id" integer PRIMARY KEY NOT NULL,
	"name" text,
	"link" text,
	"otherSide" boolean DEFAULT false,
	"connection" text,
	"element" text,
	"categories" jsonb,
	CONSTRAINT "page_id_unique" UNIQUE("id")
);
--> statement-breakpoint
ALTER TABLE "connections" ADD CONSTRAINT "connections_originPage_page_id_fk" FOREIGN KEY ("originPage") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "connections" ADD CONSTRAINT "connections_targetPage_page_id_fk" FOREIGN KEY ("targetPage") REFERENCES "public"."page"("id") ON DELETE cascade ON UPDATE no action;