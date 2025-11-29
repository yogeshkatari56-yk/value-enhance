import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const improvementIdeas = pgTable("improvement_ideas", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  roi: integer("roi").notNull(),
  cost: text("cost").notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertImprovementIdeaSchema = createInsertSchema(improvementIdeas).omit({
  id: true,
  createdAt: true,
});

export type InsertImprovementIdea = z.infer<typeof insertImprovementIdeaSchema>;
export type ImprovementIdea = typeof improvementIdeas.$inferSelect;

export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  location: text("location").notNull(),
  price: text("price").notNull(),
  beds: integer("beds").notNull(),
  baths: integer("baths").notNull(),
  sqft: integer("sqft").notNull(),
  type: text("type").notNull(),
  rating: text("rating").notNull(),
  tag: text("tag").notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
  createdAt: true,
});

export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Property = typeof properties.$inferSelect;

export const propertyEvaluations = pgTable("property_evaluations", {
  id: serial("id").primaryKey(),
  propertyType: text("property_type").notNull(),
  size: integer("size").notNull(),
  location: text("location").notNull(),
  budget: integer("budget").notNull(),
  goal: text("goal").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPropertyEvaluationSchema = createInsertSchema(propertyEvaluations).omit({
  id: true,
  createdAt: true,
});

export type InsertPropertyEvaluation = z.infer<typeof insertPropertyEvaluationSchema>;
export type PropertyEvaluation = typeof propertyEvaluations.$inferSelect;
