import { Router } from 'express';
import * as adminController from '../controllers/admin.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { UserRole } from '../types';

const router = Router();

router.get('/settings', authMiddleware(UserRole.Admin), adminController.getSettings);
router.patch('/settings', authMiddleware(UserRole.Admin), adminController.updateSettings);
router.get('/audit-log', authMiddleware(UserRole.Admin), adminController.getAuditLogs);

router.delete('/users/:id', authMiddleware(UserRole.Admin), adminController.deleteUser);
router.patch('/users/:id', authMiddleware(UserRole.Admin), adminController.updateUser);

export default router;