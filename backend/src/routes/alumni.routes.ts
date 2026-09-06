import { Router } from 'express';
// import * as alumniController from '../controllers/alumni.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';

const router = Router();

// Example of an alumni-specific route
// router.post('/jobs', authMiddleware(UserRole.Alumni, UserRole.Admin), alumniController.postJob);
// router.post('/mentor', authMiddleware(UserRole.Alumni), alumniController.registerAsMentor);


export default router;
