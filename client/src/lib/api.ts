import type { ImprovementIdea, InsertImprovementIdea, Property, PropertyEvaluation, InsertPropertyEvaluation } from "@shared/schema";

const API_BASE = "/api";

// Improvement Ideas API
export async function getImprovementIdeas(): Promise<ImprovementIdea[]> {
  const response = await fetch(`${API_BASE}/improvement-ideas`);
  if (!response.ok) throw new Error("Failed to fetch improvement ideas");
  return response.json();
}

export async function createImprovementIdea(idea: InsertImprovementIdea): Promise<ImprovementIdea> {
  const response = await fetch(`${API_BASE}/improvement-ideas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(idea),
  });
  if (!response.ok) throw new Error("Failed to create improvement idea");
  return response.json();
}

export async function deleteImprovementIdea(id: number): Promise<void> {
  const response = await fetch(`${API_BASE}/improvement-ideas/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Failed to delete improvement idea");
}

// Properties API
export async function getProperties(): Promise<Property[]> {
  const response = await fetch(`${API_BASE}/properties`);
  if (!response.ok) throw new Error("Failed to fetch properties");
  return response.json();
}

// Property Evaluations API
export async function createPropertyEvaluation(evaluation: InsertPropertyEvaluation): Promise<PropertyEvaluation> {
  const response = await fetch(`${API_BASE}/property-evaluations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(evaluation),
  });
  if (!response.ok) throw new Error("Failed to create property evaluation");
  return response.json();
}

export async function getPropertyEvaluations(): Promise<PropertyEvaluation[]> {
  const response = await fetch(`${API_BASE}/property-evaluations`);
  if (!response.ok) throw new Error("Failed to fetch property evaluations");
  return response.json();
}
