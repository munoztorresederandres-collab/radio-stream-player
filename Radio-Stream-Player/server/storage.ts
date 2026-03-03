import { db } from "./db";
import { adminSettings, type AdminSettingsResponse } from "@shared/schema";

export interface IStorage {
  getSettings(): Promise<AdminSettingsResponse | undefined>;
  seedSettings(url: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getSettings(): Promise<AdminSettingsResponse | undefined> {
    const [settings] = await db.select().from(adminSettings).limit(1);
    return settings;
  }

  async seedSettings(url: string): Promise<void> {
    const existing = await this.getSettings();
    if (!existing) {
      await db.insert(adminSettings).values({ streamUrl: url });
    }
  }
}

export const storage = new DatabaseStorage();