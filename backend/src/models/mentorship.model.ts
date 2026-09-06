import { Schema, model, Document, Types } from 'mongoose';
import { MentorshipStatus } from '../types';

const MessageSchema = new Schema({
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
}, { _id: false });

const MentorshipSchema = new Schema({
    mentorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    menteeId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
        type: String,
        enum: Object.values(MentorshipStatus),
        default: MentorshipStatus.Active,
    },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
    messages: [MessageSchema],
}, { timestamps: true });

export interface IMentorship extends Document {
    mentorId: Types.ObjectId;
    menteeId: Types.ObjectId;
    status: MentorshipStatus;
    startDate: Date;
    endDate?: Date;
    messages: { senderId: Types.ObjectId; text: string; timestamp: Date }[];
}

const Mentorship = model<IMentorship>('Mentorship', MentorshipSchema);

export default Mentorship;