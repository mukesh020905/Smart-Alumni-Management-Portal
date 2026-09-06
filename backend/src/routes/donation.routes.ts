import { Router } from 'express';
import * as donationController from '../controllers/donation.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';
import { validate } from '../middlewares/validate.middleware';
import { createDonationSchema, updateDonationSchema } from '../schemas/donation.schema';

const router = Router();

router.route('/')
    .get(authMiddleware(), donationController.getDonations)
    .post(authMiddleware(UserRole.Student, UserRole.Alumni, UserRole.Faculty), validate(createDonationSchema), donationController.createDonation);

router.route('/:id')
    .patch(authMiddleware(UserRole.Admin), validate(updateDonationSchema), donationController.updateDonation)
    .delete(authMiddleware(UserRole.Admin), donationController.deleteDonation);

export default router;