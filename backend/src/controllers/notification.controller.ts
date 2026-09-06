import { Request, Response, NextFunction } from 'express';
import * as notificationService from '../services/notification.service';
import AppError from '../utils/AppError';
import { CreateNotificationInput } from '../schemas/notification.schema';

export const getMyNotifications = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = res.locals.user._id;
        const notifications = await notificationService.findNotificationsForUser(userId);
        res.status(200).json({
            status: 'success',
            results: notifications.length,
            data: { notifications },
        });
    } catch (error) {
        next(error);
    }
};

export const createNotification = async (req: Request<{}, {}, CreateNotificationInput>, res: Response, next: NextFunction) => {
    try {
        const notification = await notificationService.createNotification(req.body);
        res.status(201).json({
            status: 'success',
            data: { notification },
        });
    } catch (error) {
        next(error);
    }
};

export const markAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const notificationId = req.params.id;
        const userId = res.locals.user._id;
        const notification = await notificationService.markNotificationAsRead(notificationId, userId);
        res.status(200).json({
            status: 'success',
            data: { notification },
        });
    } catch (error) {
        next(error);
    }
};

export const markAllAsRead = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await notificationService.markAllNotificationsAsRead(res.locals.user._id);
        res.status(200).json({
            status: 'success',
            message: 'All notifications marked as read.',
        });
    } catch (error) {
        next(error);
    }
};

export const deleteNotification = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await notificationService.deleteNotification(req.params.id, res.locals.user._id);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};