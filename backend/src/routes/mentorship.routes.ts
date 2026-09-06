import { Router } from 'express';
import * as mentorshipController from '../controllers/mentorship.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createMentorshipSchema, updateMentorshipSchema } from '../schemas/mentorship.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), mentorshipController.getMentorships)
    .post(authMiddleware(UserRole.Student), validate(createMentorshipSchema), mentorshipController.createMentorship);

router.route('/:id')
    .patch(authMiddleware(), validate(updateMentorshipSchema), mentorshipController.updateMentorship)
    .delete(authMiddleware(), mentorshipController.deleteMentorship);

router.post('/:id/message', authMiddleware(), mentorshipController.sendMessage);

export default router;