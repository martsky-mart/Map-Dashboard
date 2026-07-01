import { pgTable, serial, text, real, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const mapNodesTable = pgTable("map_nodes", {
  id:     serial("id").primaryKey(),
  label:  text("label").notNull(),
  cx:     real("cx").notNull(),
  cy:     real("cy").notNull(),
  status: text("status").notNull().default("active"),
  warn:   boolean("warn").default(false),
});

export const insertMapNodeSchema = createInsertSchema(mapNodesTable).omit({ id: true });
export type InsertMapNode = z.infer<typeof insertMapNodeSchema>;
export type MapNode = typeof mapNodesTable.$inferSelect;
