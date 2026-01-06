import { z } from 'zod';

export const createStorySchema = z.object({
  userId: z.number().int().positive(),
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  location: z.string().max(200).optional()
});

export const updateStorySchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(1).optional(),
  location: z.string().max(200).optional()
});
