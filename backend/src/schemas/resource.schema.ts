import { z } from 'zod';

export const createResourceSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    link: z.string().url().optional(),
    tags: z.array(z.string()).optional(),
});

export const updateResourceSchema = createResourceSchema.partial();

export type CreateResourceInput = z.infer<typeof createResourceSchema>;
export type UpdateResourceInput = z.infer<typeof updateResourceSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateResourceInput:
 *       type: object
 *       required: [title, description]
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         link:
 *           type: string
 *           format: url
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *     UpdateResourceInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         link:
 *           type: string
 *           format: url
 *         tags:
 *           type: array
 *           items:
 *             type: string
 */