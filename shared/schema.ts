import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: text("password").notNull(),
  name: varchar("name", { length: 255}).notNull(),
  resetToken: varchar("reset_token", { length: 255 }),
  resetTokenExpiry: timestamp("reset_token_expiry"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, "Reset token is required"),
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string().min(6, "Confirm password is required"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type User = typeof users.$inferSelect;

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
