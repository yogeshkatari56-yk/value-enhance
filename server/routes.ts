import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertImprovementIdeaSchema, insertPropertySchema, insertPropertyEvaluationSchema, insertUserSchema, loginSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth Routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }
      const user = await storage.createUser(validatedData);
      res.status(201).json({ id: user.id, email: user.email, name: user.name });
    } catch (error: any) {
      console.error("Error signing up:", error);
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      const user = await storage.getUserByEmail(validatedData.email);
      if (!user) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      const passwordValid = await (storage as any).verifyPassword(validatedData.password, user.password);
      if (!passwordValid) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error: any) {
      console.error("Error logging in:", error);
      res.status(400).json({ error: error.message || "Invalid credentials" });
    }
  });

  app.post("/api/auth/logout", (_req, res) => {
    res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", (_req, res) => {
    // For now, return null. In a real app, you'd check session/JWT
    res.json(null);
  });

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
