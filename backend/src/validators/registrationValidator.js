
import { z } from 'zod'

const participantSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().toLowerCase().max(254).email(),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  college: z.string().trim().min(2).max(150),
  department: z.string().trim().min(2).max(100),
  studyYear: z.enum(['1', '2', '3', '4', '5', 'pg', 'other']),
}).strict()

export const registrationSchema = z.object({
  eventId: z.string().trim().toUpperCase().regex(/^EVT\d{3,}$/),
  participant: participantSchema,
  teamName: z.string().trim().max(60).default(''),
  teamSize: z.number().int().min(1),
  members: z.array(participantSchema).max(50).default([]),
  acceptedRules: z.literal(true),
}).strict()
