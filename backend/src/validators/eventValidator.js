
import { z } from 'zod'

export const eventSchema = z.object({
  eventId: z.string().trim().toUpperCase().regex(/^EVT\d{3,}$/),
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(2).max(100),
  category: z.enum([
    'Technical',
    'Cultural',
    'Gaming',
    'Creative',
    'Sports',
  ]),
  tagline: z.string().trim().min(1).max(150),
  description: z.string().trim().min(1).max(3000),
  participationType: z.enum(['Individual', 'Team']),
  teamSize: z.object({
    min: z.number().int().min(1),
    max: z.number().int().min(1),
  }).strict(),
  startAt: z.iso.datetime({ offset: true }),
  duration: z.string().trim().min(1).max(50),
  venue: z.string().trim().min(1).max(150),
  fee: z.number().int().nonnegative(),
  prizePool: z.number().int().nonnegative(),
  capacity: z.number().int().positive(),
  difficulty: z.enum([
    'Beginner',
    'Intermediate',
    'Advanced',
    'All Levels',
  ]),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  icon: z.string().trim().min(1).max(50),
  featured: z.boolean().default(false),
  rules: z.array(
    z.string().trim().min(1).max(500)
  ).min(1).max(30),
}).strict().refine(
  (data) =>
    data.teamSize.min <= data.teamSize.max &&
    (data.participationType === 'Individual'
      ? data.teamSize.min === 1 && data.teamSize.max === 1
      : data.teamSize.min >= 2),
  {
    message: 'Invalid team size.',
    path: ['teamSize'],
  }
)

export const eventStatusSchema = z.object({
  status: z.enum([
    'draft',
    'open',
    'closed',
    'cancelled',
    'completed',
  ]),
}).strict()
