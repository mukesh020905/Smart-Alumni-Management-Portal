import { z } from 'zod';

// This is a simplified schema. A real app would have more detailed validation.
const socialLinksSchema = z.object({
  linkedin: z.string().url().optional(),
  github: z.string().url().optional(),
  portfolio: z.string().url().optional(),
}).optional();

export const updateUserProfileSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    headline: z.string().optional(),
    email: z.string().email(),
    profilePicture: z.string().url().nullable().optional(),
    socialLinks: socialLinksSchema,
    skills: z.array(z.string()).optional(),
    // Add other profile fields here as needed for validation
});

export type UpdateUserProfileInput = z.infer<typeof updateUserProfileSchema>;
