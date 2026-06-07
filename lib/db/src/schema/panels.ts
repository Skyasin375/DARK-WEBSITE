import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const panelsTable = pgTable("panels", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  features: text("features").array().notNull().default([]),
  tags: text("tags").array().notNull().default([]),
  notice: text("notice"),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const panelPlansTable = pgTable("panel_plans", {
  id: serial("id").primaryKey(),
  panelId: serial("panel_id").notNull().references(() => panelsTable.id, { onDelete: "cascade" }),
  durationDays: serial("duration_days").notNull(),
  price: text("price").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPanelSchema = createInsertSchema(panelsTable).omit({ id: true, createdAt: true });
export const insertPlanSchema = createInsertSchema(panelPlansTable).omit({ id: true, createdAt: true });
export type InsertPanel = z.infer<typeof insertPanelSchema>;
export type Panel = typeof panelsTable.$inferSelect;
export type Plan = typeof panelPlansTable.$inferSelect;
