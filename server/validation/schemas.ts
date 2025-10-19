import { z } from 'zod';

export const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  name: z.string().min(1, 'Name is required'),
  role: z.string().optional().default('user'),
  avatar: z.string().optional(),
  theme: z.string().optional().default('dark'),
  language: z.string().optional().default('ru'),
  notificationsEnabled: z.boolean().optional().default(true),
});

export const updateUserSchema = z.object({
  email: z.string().email('Invalid email format').optional(),
  name: z.string().min(1).optional(),
  role: z.string().optional(),
  avatar: z.string().optional(),
  theme: z.string().optional(),
  language: z.string().optional(),
  notificationsEnabled: z.boolean().optional(),
});

export const createProjectSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  userId: z.number().int().positive('User ID must be positive'),
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  status: z.string().optional().default('not_started'),
  pinned: z.boolean().optional().default(false),
  tags: z.array(z.string()).optional().default([]),
});

export const updateProjectSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  status: z.string().optional(),
  pinned: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const createNoteSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  userId: z.number().int().positive(),
  type: z.enum(['user', 'ai']).optional().default('user'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  priority: z.enum(['high', 'medium', 'low', 'none']).optional().default('medium'),
  status: z.enum(['pending', 'in_progress', 'completed', 'closed']).optional().default('pending'),
  tags: z.array(z.string()).optional().default([]),
  relatedTo: z.array(z.object({
    type: z.string(),
    id: z.string(),
    name: z.string(),
  })).optional().default([]),
  pinned: z.boolean().optional().default(false),
  createdBy: z.string().min(1),
});

export const updateNoteSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  priority: z.enum(['high', 'medium', 'low', 'none']).optional(),
  status: z.enum(['pending', 'in_progress', 'completed', 'closed']).optional(),
  tags: z.array(z.string()).optional(),
  relatedTo: z.array(z.object({
    type: z.string(),
    id: z.string(),
    name: z.string(),
  })).optional(),
  pinned: z.boolean().optional(),
});

export const createReportSchema = z.object({
  id: z.string().min(1),
  projectId: z.string().min(1),
  name: z.string().min(1, 'Name is required'),
  selections: z.object({
    accounts: z.array(z.string()),
    campaigns: z.array(z.string()),
    adsets: z.array(z.string()),
    ads: z.array(z.string()),
    creatives: z.array(z.string()),
  }),
  activeTab: z.string().optional().default('campaigns'),
  selectedMetrics: z.array(z.string()).min(1, 'At least one metric required'),
  chartSlots: z.any(),
  metricCards: z.any(),
  pinned: z.boolean().optional().default(false),
  tags: z.array(z.string()).optional().default([]),
});

export const updateReportSchema = z.object({
  name: z.string().min(1).optional(),
  selections: z.object({
    accounts: z.array(z.string()),
    campaigns: z.array(z.string()),
    adsets: z.array(z.string()),
    ads: z.array(z.string()),
    creatives: z.array(z.string()),
  }).optional(),
  activeTab: z.string().optional(),
  selectedMetrics: z.array(z.string()).optional(),
  chartSlots: z.any().optional(),
  metricCards: z.any().optional(),
  pinned: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
});

export const createAdAccountSchema = z.object({
  id: z.string().min(1),
  userId: z.number().int().positive(),
  name: z.string().min(1, 'Name is required'),
  currency: z.string().min(1, 'Currency is required'),
  status: z.string().min(1, 'Status is required'),
  spendCap: z.string().optional(),
  balance: z.string().optional(),
  campaigns: z.number().int().optional().default(0),
  activeCampaigns: z.number().int().optional().default(0),
});

export const updateAdAccountSchema = z.object({
  name: z.string().min(1).optional(),
  currency: z.string().min(1).optional(),
  status: z.string().min(1).optional(),
  spendCap: z.string().optional(),
  balance: z.string().optional(),
  campaigns: z.number().int().optional(),
  activeCampaigns: z.number().int().optional(),
});
