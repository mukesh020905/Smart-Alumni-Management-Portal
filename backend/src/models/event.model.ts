import { Schema, model, Document, Types } from 'mongoose';

const SpeakerSchema = new Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    imageUrl: String,
}, { _id: false });

const AgendaItemSchema = new Schema({
    id: { type: String, required: true },
    time: { type: String, required: true },
    topic: { type: String, required: true },
    description: String,
}, { _id: false });

const EventFeedbackSchema = new Schema({
    id: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
}, { _id: false });


const EventSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    eventType: { type: String, required: true },
    purpose: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    capacity: { type: Number },
    image: { type: String },
    status: {
        type: String,
        enum: ['upcoming', 'past', 'cancelled', 'pending'],
        default: 'upcoming',
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    participants: [{
        type: Schema.Types.ObjectId,
        ref: 'User',
    }],
    audience: [{
        type: String,
        enum: ['Alumni', 'Faculty', 'Student', 'All'],
    }],
    speakers: [SpeakerSchema],
    agenda: [AgendaItemSchema],
    feedback: [EventFeedbackSchema],
}, { timestamps: true });

export interface IEvent extends Document {
    title: string;
    description: string;
    eventType: string;
    purpose: string;
    date: Date;
    location: string;
    capacity?: number;
    image?: string;
    status: 'upcoming' | 'past' | 'cancelled' | 'pending';
    createdBy: Types.ObjectId;
    participants: Types.ObjectId[];
    audience: ('Alumni' | 'Faculty' | 'Student' | 'All')[];
    speakers: { id: string; name: string; title: string; imageUrl?: string }[];
    agenda: { id: string; time: string; topic: string; description?: string }[];
    feedback: { id: string; user: Types.ObjectId; rating: number; comment: string; createdAt: Date }[];
}

const Event = model<IEvent>('Event', EventSchema);

export default Event;
