import { Router } from 'express';
import * as resourceController from '../controllers/resource.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createResourceSchema, updateResourceSchema } from '../schemas/resource.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), resourceController.getResources)
    .post(authMiddleware(UserRole.Admin, UserRole.Faculty, UserRole.Alumni), validate(createResourceSchema), resourceController.createResource);

router.route('/:id')
    .patch(authMiddleware(UserRole.Admin, UserRole.Faculty, UserRole.Alumni), validate(updateResourceSchema), resourceController.updateResource)
    .delete(authMiddleware(UserRole.Admin, UserRole.Faculty, UserRole.Alumni), resourceController.deleteResource);

export default router;