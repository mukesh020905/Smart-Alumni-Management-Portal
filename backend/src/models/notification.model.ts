import { Schema, model, Document, Types } from 'mongoose';
import { NotificationType } from '../types';

const NotificationSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fromUser: {
        _id: { type: Schema.Types.ObjectId, ref: 'User' },
        name: String,
        profilePhotoUrl: String,
    },
    type: { type: String, enum: Object.values(NotificationType), required: true },
    message: { type: String, required: true },
    isRead: { type: Boolean, default: false },
    relatedData: {
        eventId: { type: Schema.Types.ObjectId, ref: 'Event' },
        mentorshipId: { type: Schema.Types.ObjectId, ref: 'Mentorship' },
    },
}, { timestamps: true });

export interface INotification extends Document {
    userId: Types.ObjectId;
    fromUser?: { _id: Types.ObjectId; name: string; profilePhotoUrl?: string; };
    type: NotificationType;
    message: string;
    isRead: boolean;
    relatedData?: { eventId?: Types.ObjectId; mentorshipId?: Types.ObjectId; };
}

const Notification = model<INotification>('Notification', NotificationSchema);

export default Notification;