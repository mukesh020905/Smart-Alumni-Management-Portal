import { Schema, model, Document, Types } from 'mongoose';

const ProposedProjectSchema = new Schema({
    title: { type: String, required: true },
    fundingGoal: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    imageUrl: { type: String },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    proposedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true });

export interface IProposedProject extends Document {
    title: string;
    fundingGoal: string;
    description: string;
    category: string;
    imageUrl?: string;
    status: 'pending' | 'approved' | 'rejected';
    proposedBy: Types.ObjectId;
}

const ProposedProject = model<IProposedProject>('ProposedProject', ProposedProjectSchema);

export default ProposedProject;