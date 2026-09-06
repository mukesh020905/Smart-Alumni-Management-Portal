import { z } from 'zod';

export const proposeProjectSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    fundingGoal: z.string().min(1, 'Funding Goal is required'),
    description: z.string().min(1, 'Description is required'),
    category: z.string().min(1, 'Category is required'),
    imageUrl: z.string().url().optional(),
});

export const updateProposedProjectSchema = proposeProjectSchema.partial();

export type ProposeProjectInput = z.infer<typeof proposeProjectSchema>;
export type UpdateProposedProjectInput = z.infer<typeof updateProposedProjectSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     ProposeProjectInput:
 *       type: object
 *       required: [title, fundingGoal, description, category]
 *       properties:
 *         title:
 *           type: string
 *         fundingGoal:
 *           type: string
 *         description:
 *           type: string
 *         category:
 *           type: string
 *         imageUrl:
 *           type: string
 *           format: url
 *     UpdateProposedProjectInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         fundingGoal:
 *           type: string
 *         description:
 *           type: string
 *         category:
 *           type: string
 *         imageUrl:
 *           type: string
 *           format: url
 */