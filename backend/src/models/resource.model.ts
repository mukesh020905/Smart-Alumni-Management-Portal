import { Schema, model, Document, Types } from 'mongoose';

const ResourceSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    link: { type: String },
    tags: [{ type: String }],
    postedDate: { type: Date, default: Date.now },
    postedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, { timestamps: true });

export interface IResource extends Document {
    title: string;
    description: string;
    link?: string;
    tags?: string[];
    postedDate: Date;
    postedBy: Types.ObjectId;
}

const Resource = model<IResource>('Resource', ResourceSchema);

export default Resource;