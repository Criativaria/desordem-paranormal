import { integer, jsonb, pgTable, primaryKey, text } from "drizzle-orm/pg-core";

export const page = pgTable("page", {
  id: integer().primaryKey().unique(),
  name: text(),
  link: text(),
  occultism: integer().references(() => occultism.id, {
    onDelete: "cascade",
  }),
  element: integer().references(() => element.id, { onDelete: "cascade" }),

  categories: jsonb("categories").$type<string[]>(),
});

export const connection = pgTable(
  "connections",
  {
    originPage: integer()
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),

    targetPage: integer()
      .notNull()
      .references(() => page.id, { onDelete: "cascade" }),
  },
  (table) => [primaryKey({ columns: [table.originPage, table.targetPage] })],
);

export const occultism = pgTable("occultism", {
  id: integer().primaryKey(),
  type: text({ enum: ["criature", "occultist"] }),
});

export const element = pgTable("element", {
  id: integer().primaryKey(),
  type: text({ enum: ["blood", "death", "energy", "knowledge"] }),
});
