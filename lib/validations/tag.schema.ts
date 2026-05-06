import { z } from 'zod'

export const tagSchema = z.object({
  name: z.string().min(1, 'Name is required').max(30),
  slug: z.string().min(1, 'Slug is required'),
})

export type TagFormValues = z.infer<typeof tagSchema>
