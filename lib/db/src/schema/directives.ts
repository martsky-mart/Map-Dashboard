import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const directivesTable = pgTable("directives", {
  id:          serial("id").primaryKey(),
  code:        text("code").notNull(),
  description: text("description").notNull(),
  status:      text("status").notNull().default("pending"),
  createdAt:   timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertDirectiveSchema = createInsertSchema(directivesTable).omit({ id: true, createdAt: true });
export type InsertDirective = z.infer<typeof insertDirectiveSchema>;
export type Directive = typeof directivesTable.$inferSelect;
