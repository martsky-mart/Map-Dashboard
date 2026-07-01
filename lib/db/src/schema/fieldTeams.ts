import { pgTable, serial, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const fieldTeamsTable = pgTable("field_teams", {
  id:       serial("id").primaryKey(),
  name:     text("name").notNull(),
  role:     text("role").notNull(),
  status:   text("status").notNull().default("standby"),
  location: text("location").notNull(),
});

export const insertFieldTeamSchema = createInsertSchema(fieldTeamsTable).omit({ id: true });
export type InsertFieldTeam = z.infer<typeof insertFieldTeamSchema>;
export type FieldTeam = typeof fieldTeamsTable.$inferSelect;
