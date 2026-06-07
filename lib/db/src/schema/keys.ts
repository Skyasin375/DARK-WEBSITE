import { pgTable, text, serial, timestamp, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { panelsTable } from "./panels";
import { usersTable } from "./users";

export const panelKeysTable = pgTable("panel_keys", {
  id: serial("id").primaryKey(),
  panelId: integer("panel_id").notNull().references(() => panelsTable.id, { onDelete: "cascade" }),
  keyValue: text("key_value").notNull(),
  durationDays: integer("duration_days").notNull(),
  isUsed: boolean("is_used").notNull().default(false),
  usedByUserId: integer("used_by_user_id").references(() => usersTable.id),
  usedAt: timestamp("used_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertKeySchema = createInsertSchema(panelKeysTable).omit({ id: true, createdAt: true });
export type InsertKey = z.infer<typeof insertKeySchema>;
export type PanelKey = typeof panelKeysTable.$inferSelect;
