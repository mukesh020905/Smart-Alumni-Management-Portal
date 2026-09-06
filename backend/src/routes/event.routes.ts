import { Router } from 'express';
import * as eventController from '../controllers/event.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createEventSchema, updateEventSchema } from '../schemas/event.schema';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event management
 */

router.route('/')
    /**
     * @swagger
     * /events:
     *   get:
     *     summary: Get all events
     *     tags: [Events]
     *     responses:
     *       200:
     *         description: A list of all events.
     */
    .get(eventController.getAllEvents)
    /**
     * @swagger
     * /events:
     *   post:
     *     summary: Create a new event (Admin, Faculty, Alumni)
     *     tags: [Events]
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/CreateEventInput'
     *     responses:
     *       201:
     *         description: Event created successfully.
     *       403:
     *         description: Forbidden.
     */
    .post(authMiddleware(UserRole.Admin, UserRole.Faculty, UserRole.Alumni), validate(createEventSchema), eventController.createEvent);

router.route('/:id')
    /**
     * @swagger
     * /events/{id}:
     *   get:
     *     summary: Get a single event by ID
     *     tags: [Events]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *     responses:
     *       200:
     *         description: Event data.
     *       404:
     *         description: Event not found.
     */
    .get(eventController.getEvent)
    /**
     * @swagger
     * /events/{id}:
     *   patch:
     *     summary: Update an event (Admin or creator only)
     *     tags: [Events]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *     requestBody:
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/UpdateEventInput'
     *     responses:
     *       200:
     *         description: Event updated successfully.
     *       403:
     *         description: Forbidden.
     *       404:
     *         description: Event not found.
     */
    .patch(authMiddleware(), validate(updateEventSchema), eventController.updateEvent)
    /**
     * @swagger
     * /events/{id}:
     *   delete:
     *     summary: Delete an event (Admin or creator only)
     *     tags: [Events]
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *     responses:
     *       204:
     *         description: Event deleted successfully.
     *       403:
     *         description: Forbidden.
     */
    .delete(authMiddleware(), eventController.deleteEvent);

/**
 * @swagger
 * /events/{id}/rsvp:
 *   post:
 *     summary: RSVP for an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Successfully RSVP'd.
 */
router.post('/:id/rsvp', authMiddleware(), eventController.rsvpForEvent);

/**
 * @swagger
 * /events/{id}/unregister:
 *   post:
 *     summary: Unregister from an event
 *     tags: [Events]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Successfully unregistered.
 */
router.post('/:id/unregister', authMiddleware(), eventController.unregisterFromEvent);


export default router;
