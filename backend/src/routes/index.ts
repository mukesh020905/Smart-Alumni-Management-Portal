import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import eventRoutes from './event.routes';
import notificationRoutes from './notification.routes';
import jobRoutes from './job.routes';
import resourceRoutes from './resource.routes';
import mentorshipRoutes from './mentorship.routes';
import researchRoutes from './researchOpportunity.routes';
import donationRoutes from './donation.routes';
import adminRoutes from './admin.routes';
import proposedProjectRoutes from './proposedProject.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/events', eventRoutes);
router.use('/notifications', notificationRoutes);
router.use('/jobs', jobRoutes);
router.use('/resources', resourceRoutes);
router.use('/mentorships', mentorshipRoutes);
router.use('/research', researchRoutes);
router.use('/donations', donationRoutes);
router.use('/admin', adminRoutes);
router.use('/proposed-projects', proposedProjectRoutes);

export default router;
