import { z } from 'zod'

export const articleSchema = z.object({
  title: z.string().min(3),
  excerpt: z.string().max(300).optional(),
  author_name: z.string().min(2),
  author_id: z.string().uuid().optional(),
  school_name: z.string().optional(),
  student_class: z.string().optional(),
  issue_id: z.string().uuid().optional().or(z.literal('')),
  cover_image_url: z.string().url().optional().or(z.literal('')),
  read_time_minutes: z.coerce.number().int().min(1).max(120).default(5),
  is_featured: z.coerce.boolean().default(false),
  content: z.unknown().nullable().optional(),
})

