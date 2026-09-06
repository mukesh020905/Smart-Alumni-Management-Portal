import { Schema, model, Document, Types } from 'mongoose';

const ResearchOpportunitySchema = new Schema({
    title: { type: String, required: true },
    fieldOfStudy: { type: String, required: true },
    description: { type: String, required: true },
    facultySupervisor: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    requirements: [{ type: String }],
    applicationDeadline: { type: Date, required: true },
    postedDate: { type: Date, default: Date.now },
}, { timestamps: true });

export interface IResearchOpportunity extends Document {
    title: string;
    fieldOfStudy: string;
    description: string;
    facultySupervisor: Types.ObjectId;
    requirements?: string[];
    applicationDeadline: Date;
    postedDate: Date;
}

const ResearchOpportunity = model<IResearchOpportunity>('ResearchOpportunity', ResearchOpportunitySchema);

export default ResearchOpportunity;