import { Router } from 'express';
import * as researchOpportunityController from '../controllers/researchOpportunity.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createResearchOpportunitySchema, updateResearchOpportunitySchema } from '../schemas/researchOpportunity.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), researchOpportunityController.getResearchOpportunities)
    .post(authMiddleware(UserRole.Admin, UserRole.Faculty), validate(createResearchOpportunitySchema), researchOpportunityController.createResearchOpportunity);

router.route('/:id')
    .patch(authMiddleware(UserRole.Admin, UserRole.Faculty), validate(updateResearchOpportunitySchema), researchOpportunityController.updateResearchOpportunity)
    .delete(authMiddleware(UserRole.Admin, UserRole.Faculty), researchOpportunityController.deleteResearchOpportunity);

export default router;