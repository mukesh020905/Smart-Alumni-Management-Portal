import { Schema, model, Document, Types } from 'mongoose';
import { JobType } from '../types';

const JobSchema = new Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    type: {
        type: String,
        enum: Object.values(JobType),
        default: JobType.FullTime,
    },
    description: { type: String, required: true },
    requirements: [{ type: String }],
    postedDate: { type: Date, default: Date.now },
    postedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
}, { timestamps: true });

export interface IJob extends Document {
    title: string;
    company: string;
    location: string;
    type: JobType;
    description: string;
    requirements?: string[];
    postedDate: Date;
    postedBy: Types.ObjectId;
    status: 'pending' | 'approved' | 'rejected';
}

const Job = model<IJob>('Job', JobSchema);

export default Job;