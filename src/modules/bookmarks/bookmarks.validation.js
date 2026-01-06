import { z } from 'zod';

export const createBookmarkSchema = z.object({
  userId: z.number().int().positive(),
  storyId: z.number().int().positive()
});
