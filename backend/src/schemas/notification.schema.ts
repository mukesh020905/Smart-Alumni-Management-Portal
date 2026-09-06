import { z } from 'zod';
import { NotificationType } from '../types';

export const createNotificationSchema = z.object({
    userId: z.string().min(1, 'User ID is required'),
    fromUser: z.object({
        _id: z.string(),
        name: z.string(),
        profilePhotoUrl: z.string().optional(),
    }).optional(),
    type: z.nativeEnum(NotificationType),
    message: z.string().min(1, 'Message is required'),
    relatedData: z.object({
        eventId: z.string().optional(),
        mentorshipId: z.string().optional(),
    }).optional(),
});

export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateNotificationInput:
 *       type: object
 *       required: [userId, type, message]
 *       properties:
 *         userId:
 *           type: string
 *         fromUser:
 *           type: object
 *           properties:
 *             _id:
 *               type: string
 *             name:
 *               type: string
 *             profilePhotoUrl:
 *               type: string
 *         type:
 *           type: string
 *           enum: [MENTORING_REQUEST, MENTORING_ACCEPTED, MENTORING_REJECTED, EVENT_RSVP, CONNECTION_REQUEST, JOB_POSTING, RESOURCE_POSTING, RESEARCH_OPPORTUNITY_POSTING, GENERIC_INFO, MENTORSHIP_ENDED, EVENT_PENDING_APPROVAL, JOB_PENDING_APPROVAL, PROJECT_PROPOSAL_APPROVED, PROJECT_PROPOSAL_REJECTED]
 *         message:
 *           type: string
 *         relatedData:
 *           type: object
 *           properties:
 *             eventId:
 *               type: string
 *             mentorshipId:
 *               type: string
 */