import { Router } from 'express';
// import * as studentController from '../controllers/student.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';

const router = Router();

// Example of a student-specific route
// router.get('/recommendations', authMiddleware(UserRole.Student), studentController.getCareerRecommendations);

export default router;
