import { 
  type ImprovementIdea, 
  type InsertImprovementIdea,
  type Property,
  type InsertProperty,
  type PropertyEvaluation,
  type InsertPropertyEvaluation,
  improvementIdeas,
  properties,
  propertyEvaluations
} from "@shared/schema";
import { db } from "../db/index";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Improvement Ideas
  getAllImprovementIdeas(): Promise<ImprovementIdea[]>;
  getImprovementIdeaById(id: number): Promise<ImprovementIdea | undefined>;
  createImprovementIdea(idea: InsertImprovementIdea): Promise<ImprovementIdea>;
  deleteImprovementIdea(id: number): Promise<void>;
  
  // Properties
  getAllProperties(): Promise<Property[]>;
  getPropertyById(id: number): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  
  // Property Evaluations
  createPropertyEvaluation(evaluation: InsertPropertyEvaluation): Promise<PropertyEvaluation>;
  getAllPropertyEvaluations(): Promise<PropertyEvaluation[]>;
}

export class DatabaseStorage implements IStorage {
  // Improvement Ideas
  async getAllImprovementIdeas(): Promise<ImprovementIdea[]> {
    return await db.select().from(improvementIdeas).orderBy(desc(improvementIdeas.createdAt));
  }

  async getImprovementIdeaById(id: number): Promise<ImprovementIdea | undefined> {
    const [idea] = await db.select().from(improvementIdeas).where(eq(improvementIdeas.id, id));
    return idea;
  }

  async createImprovementIdea(idea: InsertImprovementIdea): Promise<ImprovementIdea> {
    const [created] = await db.insert(improvementIdeas).values(idea).returning();
    return created;
  }

  async deleteImprovementIdea(id: number): Promise<void> {
    await db.delete(improvementIdeas).where(eq(improvementIdeas.id, id));
  }

  // Properties
  async getAllProperties(): Promise<Property[]> {
    return await db.select().from(properties).orderBy(desc(properties.createdAt));
  }

  async getPropertyById(id: number): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    return property;
  }

  async createProperty(property: InsertProperty): Promise<Property> {
    const [created] = await db.insert(properties).values(property).returning();
    return created;
  }

  // Property Evaluations
  async createPropertyEvaluation(evaluation: InsertPropertyEvaluation): Promise<PropertyEvaluation> {
    const [created] = await db.insert(propertyEvaluations).values(evaluation).returning();
    return created;
  }

  async getAllPropertyEvaluations(): Promise<PropertyEvaluation[]> {
    return await db.select().from(propertyEvaluations).orderBy(desc(propertyEvaluations.createdAt));
  }
}

export const storage = new DatabaseStorage();
