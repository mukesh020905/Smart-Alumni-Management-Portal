import { z } from 'zod';

export const createDonationSchema = z.object({
    amount: z.number().positive('Amount must be positive'),
    purpose: z.string().min(1, 'Purpose is required'),
    date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Invalid date format" }).optional(),
});

export const updateDonationSchema = createDonationSchema.partial();

export type CreateDonationInput = z.infer<typeof createDonationSchema>;
export type UpdateDonationInput = z.infer<typeof updateDonationSchema>;


/**
 * @swagger
 * components:
 *   schemas:
 *     CreateDonationInput:
 *       type: object
 *       required: [amount, purpose]
 *       properties:
 *         amount:
 *           type: number
 *         purpose:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 *     UpdateDonationInput:
 *       type: object
 *       properties:
 *         amount:
 *           type: number
 *         purpose:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 */