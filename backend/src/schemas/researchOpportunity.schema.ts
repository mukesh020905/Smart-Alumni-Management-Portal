import { z } from 'zod';

export const createResearchOpportunitySchema = z.object({
    title: z.string().min(1, 'Title is required'),
    fieldOfStudy: z.string().min(1, 'Field of Study is required'),
    description: z.string().min(1, 'Description is required'),
    facultySupervisor: z.string().min(1, 'Faculty Supervisor is required'),
    requirements: z.array(z.string()).optional(),
    applicationDeadline: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }),
});

export const updateResearchOpportunitySchema = createResearchOpportunitySchema.partial();

export type CreateResearchOpportunityInput = z.infer<typeof createResearchOpportunitySchema>;
export type UpdateResearchOpportunityInput = z.infer<typeof updateResearchOpportunitySchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateResearchOpportunityInput:
 *       type: object
 *       required: [title, fieldOfStudy, description, facultySupervisor, applicationDeadline]
 *       properties:
 *         title:
 *           type: string
 *         fieldOfStudy:
 *           type: string
 *         description:
 *           type: string
 *         facultySupervisor:
 *           type: string
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *         applicationDeadline:
 *           type: string
 *           format: date-time
 *     UpdateResearchOpportunityInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         fieldOfStudy:
 *           type: string
 *         description:
 *           type: string
 *         facultySupervisor:
 *           type: string
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *         applicationDeadline:
 *           type: string
 *           format: date-time
 */