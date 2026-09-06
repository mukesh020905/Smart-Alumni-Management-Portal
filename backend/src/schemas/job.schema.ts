import { z } from 'zod';
import { JobType } from '../types';

export const createJobSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    company: z.string().min(1, 'Company is required'),
    location: z.string().min(1, 'Location is required'),
    type: z.nativeEnum(JobType).default(JobType.FullTime),
    description: z.string().min(1, 'Description is required'),
    requirements: z.array(z.string()).optional(),
    postedDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }).optional(),
});

export const updateJobSchema = createJobSchema.partial();

export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateJobInput:
 *       type: object
 *       required: [title, company, location, type, description]
 *       properties:
 *         title:
 *           type: string
 *         company:
 *           type: string
 *         location:
 *           type: string
 *         type:
 *           type: string
 *           enum: [Full-time, Part-time, Internship, Contract, Volunteer]
 *         description:
 *           type: string
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *         postedDate:
 *           type: string
 *           format: date-time
 *     UpdateJobInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         company:
 *           type: string
 *         location:
 *           type: string
 *         type:
 *           type: string
 *           enum: [Full-time, Part-time, Internship, Contract, Volunteer]
 *         description:
 *           type: string
 *         requirements:
 *           type: array
 *           items:
 *             type: string
 *         postedDate:
 *           type: string
 *           format: date-time
 */