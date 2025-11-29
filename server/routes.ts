import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertImprovementIdeaSchema, insertPropertySchema, insertPropertyEvaluationSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Improvement Ideas Routes
  app.get("/api/improvement-ideas", async (req, res) => {
    try {
      const ideas = await storage.getAllImprovementIdeas();
      res.json(ideas);
    } catch (error) {
      console.error("Error fetching improvement ideas:", error);
      res.status(500).json({ error: "Failed to fetch improvement ideas" });
    }
  });

  app.post("/api/improvement-ideas", async (req, res) => {
    try {
      const validatedData = insertImprovementIdeaSchema.parse(req.body);
      const created = await storage.createImprovementIdea(validatedData);
      res.status(201).json(created);
    } catch (error) {
      console.error("Error creating improvement idea:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.delete("/api/improvement-ideas/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteImprovementIdea(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting improvement idea:", error);
      res.status(500).json({ error: "Failed to delete improvement idea" });
    }
  });

  // Properties Routes
  app.get("/api/properties", async (req, res) => {
    try {
      const propertyList = await storage.getAllProperties();
      res.json(propertyList);
    } catch (error) {
      console.error("Error fetching properties:", error);
      res.status(500).json({ error: "Failed to fetch properties" });
    }
  });

  app.post("/api/properties", async (req, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const created = await storage.createProperty(validatedData);
      res.status(201).json(created);
    } catch (error) {
      console.error("Error creating property:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  // Property Evaluations Routes
  app.post("/api/property-evaluations", async (req, res) => {
    try {
      const validatedData = insertPropertyEvaluationSchema.parse(req.body);
      const created = await storage.createPropertyEvaluation(validatedData);
      res.status(201).json(created);
    } catch (error) {
      console.error("Error creating property evaluation:", error);
      res.status(400).json({ error: "Invalid data" });
    }
  });

  app.get("/api/property-evaluations", async (req, res) => {
    try {
      const evaluations = await storage.getAllPropertyEvaluations();
      res.json(evaluations);
    } catch (error) {
      console.error("Error fetching property evaluations:", error);
      res.status(500).json({ error: "Failed to fetch evaluations" });
    }
  });

  return httpServer;
}
