import { Router } from 'express';
import * as proposedProjectController from '../controllers/proposedProject.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { proposeProjectSchema, updateProposedProjectSchema } from '../schemas/proposedProject.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), proposedProjectController.getProposedProjects)
    .post(authMiddleware(UserRole.Student, UserRole.Alumni, UserRole.Faculty), validate(proposeProjectSchema), proposedProjectController.proposeProject);

router.route('/:id')
    .patch(authMiddleware(), validate(updateProposedProjectSchema), proposedProjectController.updateProposedProject)
    .delete(authMiddleware(), proposedProjectController.deleteProposedProject);

router.patch('/:id/approve', authMiddleware(UserRole.Admin), proposedProjectController.approveProject);
router.patch('/:id/reject', authMiddleware(UserRole.Admin), proposedProjectController.rejectProject);

export default router;