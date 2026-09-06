import { Router } from 'express';
import * as notificationController from '../controllers/notification.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createNotificationSchema } from '../schemas/notification.schema';

const router = Router();

router.use(authMiddleware());

router.route('/')
    .get(notificationController.getMyNotifications)
    .post(validate(createNotificationSchema), notificationController.createNotification);

router.patch('/:id/read', notificationController.markAsRead);
router.post('/read-all', notificationController.markAllAsRead);
router.delete('/:id', notificationController.deleteNotification);

export default router;
