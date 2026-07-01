import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sectorsTable = pgTable("sectors", {
  id:        serial("id").primaryKey(),
  name:      text("name").notNull(),
  target:    integer("target").notNull(),
  actual:    integer("actual").notNull(),
  projected: integer("projected").notNull(),
});

export const insertSectorSchema = createInsertSchema(sectorsTable).omit({ id: true });
export type InsertSector = z.infer<typeof insertSectorSchema>;
export type Sector = typeof sectorsTable.$inferSelect;
