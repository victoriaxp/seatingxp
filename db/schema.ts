import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const arrivals = pgTable("arrivals", {
  nameKey: text("name_key").primaryKey(),
  name: text().notNull(),
  at: timestamp({ withTimezone: true }).notNull(),
  walkin: boolean().notNull(),
});
