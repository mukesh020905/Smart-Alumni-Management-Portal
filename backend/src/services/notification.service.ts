import Notification, { INotification } from '../models/notification.model';
import AppError from '../utils/AppError';
import { CreateNotificationInput } from '../schemas/notification.schema';

export const createNotification = async (input: CreateNotificationInput) => {
    return Notification.create(input);
};

export const findNotificationsForUser = async (userId: string) => {
    return Notification.find({ userId }).populate('fromUser', 'name profilePhotoUrl').sort('-createdAt');
};

export const markNotificationAsRead = async (notificationId: string, userId: string) => {
    const notification = await Notification.findOneAndUpdate(
        { _id: notificationId, userId },
        { isRead: true },
        { new: true }
    );
    if (!notification) {
        throw new AppError('Notification not found or unauthorized', 404);
    }
    return notification;
};

export const markAllNotificationsAsRead = async (userId: string) => {
    await Notification.updateMany({ userId, isRead: false }, { isRead: true });
};

export const deleteNotification = async (notificationId: string, userId: string) => {
    const notification = await Notification.findOneAndDelete({ _id: notificationId, userId });
    if (!notification) {
        throw new AppError('Notification not found or unauthorized', 404);
    }
};