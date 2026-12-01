
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().max(254).email(),
  enquiryType: z.enum([
    'general',
    'registration',
    'events',
    'team',
    'payment',
    'technical',
    'sponsorship',
    'other',
  ]),
  message: z.string().trim().min(10).max(1000),
}).strict()

export const contactStatusSchema = z.object({
  status: z.enum([
    'new',
    'in_progress',
    'resolved',
    'closed',
  ]),
}).strict()
