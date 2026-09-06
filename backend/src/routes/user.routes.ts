import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { uploadUserPhoto } from '../middlewares/upload.middleware';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User profile and management
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of users.
 *       403:
 *         description: Forbidden
 */
router.get('/', authMiddleware(), userController.getAllUsers);

/**
 * @swagger
 * /users/profile:
 *   patch:
 *     summary: Update the current user's profile
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               profilePicture:
 *                 type: string
 *                 format: binary
 *               profile:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated successfully.
 *       401:
 *         description: Unauthorized
 */
router.patch('/profile', authMiddleware(), uploadUserPhoto, userController.updateMyProfile);


/**
 * @swagger
 * /users/toggle-mentor:
 *   post:
 *     summary: Toggle the current user's mentor status
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Mentor status updated successfully.
 *       401:
 *         description: Unauthorized
 */
router.post('/toggle-mentor', authMiddleware(UserRole.Alumni, UserRole.Faculty), userController.toggleMentorStatus);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User data.
 *       404:
 *         description: User not found.
 */
router.get('/:id', authMiddleware(), userController.getUser);


export default router;