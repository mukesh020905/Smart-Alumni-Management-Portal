import { Router } from 'express';
import * as jobController from '../controllers/job.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createJobSchema, updateJobSchema } from '../schemas/job.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), jobController.getJobs)
    .post(authMiddleware(UserRole.Admin, UserRole.Alumni), validate(createJobSchema), jobController.createJob);

router.route('/:id')
    .patch(authMiddleware(UserRole.Admin, UserRole.Alumni), validate(updateJobSchema), jobController.updateJob)
    .delete(authMiddleware(UserRole.Admin, UserRole.Alumni), jobController.deleteJob);

export default router;