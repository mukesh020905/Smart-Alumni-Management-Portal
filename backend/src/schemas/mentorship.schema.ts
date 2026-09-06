import { z } from 'zod';
import { MentorshipStatus } from '../types';

export const createMentorshipSchema = z.object({
    mentorId: z.string().min(1, 'Mentor ID is required'),
    menteeId: z.string().min(1, 'Mentee ID is required'),
    status: z.nativeEnum(MentorshipStatus).default(MentorshipStatus.Active),
    startDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }),
    endDate: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }).optional(),
});

export const updateMentorshipSchema = createMentorshipSchema.partial();

export type CreateMentorshipInput = z.infer<typeof createMentorshipSchema>;
export type UpdateMentorshipInput = z.infer<typeof updateMentorshipSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateMentorshipInput:
 *       type: object
 *       required: [mentorId, menteeId, startDate]
 *       properties:
 *         mentorId:
 *           type: string
 *         menteeId:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, completed]
 *         startDate:
 *           type: string
 *           format: date-time
 *         endDate:
 *           type: string
 *           format: date-time
 *     UpdateMentorshipInput:
 *       type: object
 *       properties:
 *         mentorId:
 *           type: string
 *         menteeId:
 *           type: string
 *         status:
 *           type: string
 *           enum: [active, completed]
 *         startDate:
 *           type: string
 *           format: date-time
 *         endDate:
 *           type: string
 *           format: date-time
 */