import { z } from 'zod'

export const issueSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  issue_number: z.coerce.number().int().positive(),
  cover_image_url: z.string().url().optional().or(z.literal('')),
})
