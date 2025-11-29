import { 
  type ImprovementIdea, 
  type InsertImprovementIdea,
  type Property,
  type InsertProperty,
  type PropertyEvaluation,
  type InsertPropertyEvaluation,
  type User,
  type InsertUser,
  improvementIdeas,
  properties,
  propertyEvaluations,
  users
} from "@shared/schema";
import { db } from "../db/index";
import { eq, desc } from "drizzle-orm";
import { hash, verify } from "argon2";

export interface IStorage {
  // Users
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserById(id: number): Promise<User | undefined>;
  createUser(userData: InsertUser): Promise<User>;
  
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
  // Users
  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserById(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async createUser(userData: InsertUser): Promise<User> {
    const hashedPassword = await hash(userData.password);
    const [created] = await db.insert(users).values({
      ...userData,
      password: hashedPassword,
    }).returning();
    return created;
  }

  async verifyPassword(password: string, hash_: string): Promise<boolean> {
    return verify(hash_, password);
  }

  async updateUserResetToken(id: number, token: string, expiry: Date): Promise<void> {
    await db.update(users)
      .set({ resetToken: token, resetTokenExpiry: expiry })
      .where(eq(users.id, id));
  }

  async getUserByResetToken(token: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.resetToken, token));
    return user;
  }

  async updatePassword(id: number, newPassword: string): Promise<void> {
    const hashedPassword = await hash(newPassword);
    await db.update(users)
      .set({ 
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiry: null
      })
      .where(eq(users.id, id));
  }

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
