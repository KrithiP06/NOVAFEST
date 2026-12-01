
import { z } from 'zod'

export const signupSchema = z.object({
  fullName: z.string().trim().min(2).max(80),

  email: z.string()
    .trim()
    .toLowerCase()
    .max(254)
    .email(),

  password: z.string()
    .min(8, 'Password must contain at least 8 characters.')
    .refine(
      value => Buffer.byteLength(value, 'utf8') <= 72,
      'Password must not exceed 72 bytes.'
    ),

  phone: z.string()
    .trim()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid Indian mobile number.'),

  college: z.string().trim().min(2).max(150),

  department: z.string().trim().min(2).max(100),

  studyYear: z.enum([
    '1', '2', '3', '4', '5', 'pg', 'other',
  ]),
}).strict()

export const loginSchema = z.object({
  email: z.string()
    .trim()
    .toLowerCase()
    .max(254)
    .email(),

  password: z.string()
    .min(1)
    .refine(
      value => Buffer.byteLength(value, 'utf8') <= 72,
      'Invalid password.'
    ),
}).strict()
