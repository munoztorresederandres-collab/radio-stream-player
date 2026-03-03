import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const adminSettings = pgTable("admin_settings", {
  id: serial("id").primaryKey(),
  streamUrl: text("stream_url").notNull(),
});

export const insertAdminSettingsSchema = createInsertSchema(adminSettings).omit({ id: true });

export type InsertAdminSettings = z.infer<typeof insertAdminSettingsSchema>;
export type AdminSettings = typeof adminSettings.$inferSelect;
export type AdminSettingsResponse = AdminSettings;
