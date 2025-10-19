import { z } from "zod";

// User types
export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  avatar?: string;
  theme: string;
  language: string;
  notificationsEnabled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const insertUserSchema = z.object({
  email: z.string().email(),
  name: z.string(),
  role: z.string().default('user'),
  avatar: z.string().optional(),
  theme: z.string().default('dark'),
  language: z.string().default('ru'),
  notificationsEnabled: z.boolean().default(true),
});

export type InsertUser = z.infer<typeof insertUserSchema>;

// Note related types
export const noteRelatedToSchema = z.object({
  type: z.enum(['campaign', 'adset', 'ad', 'creative']),
  id: z.string(),
  name: z.string(),
});

export const aiInsightsSchema = z.object({
  confidence: z.number().min(0).max(100),
  dataPeriod: z.string(),
  keyMetrics: z.array(z.object({
    name: z.string(),
    value: z.string(),
    change: z.string(),
  })),
  suggestedAction: z.string(),
});

export const noteSchema = z.object({
  id: z.string(),
  projectId: z.string(),
  type: z.enum(['user', 'ai']),
  title: z.string(),
  description: z.string(),
  priority: z.enum(['high', 'medium', 'low', 'none']),
  status: z.enum(['pending', 'in_progress', 'completed', 'closed']),
  relatedTo: z.array(noteRelatedToSchema),
  tags: z.array(z.string()),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  pinned: z.boolean(),
  aiInsights: aiInsightsSchema.optional(),
});

export const insertNoteSchema = noteSchema.omit({ id: true, createdAt: true, updatedAt: true });

export type Note = z.infer<typeof noteSchema>;
export type InsertNote = z.infer<typeof insertNoteSchema>;
export type NoteRelatedTo = z.infer<typeof noteRelatedToSchema>;
export type AIInsights = z.infer<typeof aiInsightsSchema>;
