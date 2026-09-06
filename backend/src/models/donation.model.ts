import { Schema, model, Document, Types } from 'mongoose';

const DonationSchema = new Schema({
    amount: { type: Number, required: true },
    purpose: { type: String, required: true },
    donatedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    date: { type: Date, default: Date.now },
}, { timestamps: true });

export interface IDonation extends Document {
    amount: number;
    purpose: string;
    donatedBy: Types.ObjectId;
    date: Date;
}

const Donation = model<IDonation>('Donation', DonationSchema);

export default Donation;