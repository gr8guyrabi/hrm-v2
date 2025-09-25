import { z } from 'zod';

const emailSchema = z.union([
  z.string().min(1, 'Email is required!'),
  z.email('Invalid email address!'),
]);
export const loginSchema = z.object({
  email: emailSchema,
  password: z
    .string()
    .min(1, 'Password is required!')
    .min(6, 'Password must be at least 6 characters.'),
});
