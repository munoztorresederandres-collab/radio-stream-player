import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed the database with the provided stream URL
  const defaultStreamUrl = "https://stream-178.zeno.fm/fqi4dslzsbqvv";
  
  // We run this asynchronously so it doesn't block server startup
  storage.seedSettings(defaultStreamUrl).catch(console.error);

  app.get(api.settings.get.path, async (req, res) => {
    try {
      const settings = await storage.getSettings();
      if (!settings) {
        return res.status(404).json({ message: 'Settings not found' });
      }
      res.json(settings);
    } catch (err) {
      console.error("Error fetching settings:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}