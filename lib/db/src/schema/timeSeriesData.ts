import { pgTable, serial, text, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const odfDataTable = pgTable("odf_data", {
  id:          serial("id").primaryKey(),
  label:       text("label").notNull(),
  value:       real("value").notNull(),
  periodOrder: integer("period_order").notNull(),
});

export const sanitationDataTable = pgTable("sanitation_data", {
  id:          serial("id").primaryKey(),
  label:       text("label").notNull(),
  value:       real("value").notNull(),
  periodOrder: integer("period_order").notNull(),
});

export const incidentDataTable = pgTable("incident_data", {
  id:          serial("id").primaryKey(),
  time:        text("time").notNull(),
  active:      real("active").notNull(),
  resolved:    real("resolved").notNull(),
  periodOrder: integer("period_order").notNull(),
});

export const insertOdfDataSchema = createInsertSchema(odfDataTable).omit({ id: true });
export type InsertOdfData = z.infer<typeof insertOdfDataSchema>;

export const insertSanitationDataSchema = createInsertSchema(sanitationDataTable).omit({ id: true });
export type InsertSanitationData = z.infer<typeof insertSanitationDataSchema>;

export const insertIncidentDataSchema = createInsertSchema(incidentDataTable).omit({ id: true });
export type InsertIncidentData = z.infer<typeof insertIncidentDataSchema>;
