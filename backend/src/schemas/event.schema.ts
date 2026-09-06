import { z } from 'zod';

const speakerSchema = z.object({
    id: z.string(),
    name: z.string(),
    title: z.string(),
    imageUrl: z.string().url().optional(),
});

const agendaItemSchema = z.object({
    id: z.string(),
    time: z.string(),
    topic: z.string(),
    description: z.string().optional(),
});

export const createEventSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    eventType: z.string(),
    purpose: z.string(),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }),
    location: z.string().min(1, 'Location is required'),
    capacity: z.number().optional(),
    image: z.string().url().optional(),
    audience: z.array(z.enum(['Alumni', 'Faculty', 'Student', 'All'])).optional(),
    speakers: z.array(speakerSchema).optional(),
    agenda: z.array(agendaItemSchema).optional(),
});

export const updateEventSchema = createEventSchema.partial();

export type CreateEventInput = z.infer<typeof createEventSchema>;
export type UpdateEventInput = z.infer<typeof updateEventSchema>;


// --- Swagger Schemas ---
/**
 * @swagger
 * components:
 *   schemas:
 *     Speaker:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         title:
 *           type: string
 *         imageUrl:
 *           type: string
 *           format: url
 *     AgendaItem:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         time:
 *           type: string
 *         topic:
 *           type: string
 *         description:
 *           type: string
 *     CreateEventInput:
 *       type: object
 *       required: [title, description, date, location]
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         eventType:
 *           type: string
 *         purpose:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 *         location:
 *           type: string
 *         capacity:
 *           type: integer
 *         image:
 *           type: string
 *           format: url
 *         audience:
 *           type: array
 *           items:
 *             type: string
 *             enum: [Alumni, Faculty, Student, All]
 *         speakers:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Speaker'
 *         agenda:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/AgendaItem'
 *     UpdateEventInput:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         eventType:
 *           type: string
 *         purpose:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 *         location:
 *           type: string
 *         capacity:
 *           type: integer
 *         image:
 *           type: string
 *           format: url
 *         audience:
 *           type: array
 *           items:
 *             type: string
 *             enum: [Alumni, Faculty, Student, All]
 *         speakers:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Speaker'
 *         agenda:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/AgendaItem'
 */
