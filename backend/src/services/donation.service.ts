import Donation, { IDonation } from '../models/donation.model';
import AppError from '../utils/AppError';
import { CreateDonationInput, UpdateDonationInput } from '../schemas/donation.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const createDonation = async (input: CreateDonationInput, donatedBy: string) => {
    return Donation.create({ ...input, donatedBy });
};

export const findAllDonations = async () => {
    return Donation.find().populate('donatedBy', 'name').sort('-date');
};

export const findDonationById = async (id: string) => {
    const donation = await Donation.findById(id).populate('donatedBy', 'name');
    if (!donation) {
        throw new AppError('No donation found with that ID', 404);
    }
    return donation;
};

export const updateDonation = async (id: string, input: UpdateDonationInput, user: IUser) => {
    const donation = await findDonationById(id);

    if (donation.donatedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(donation, input);
    await donation.save();
    return donation;
};

export const deleteDonation = async (id: string, user: IUser) => {
    const donation = await findDonationById(id);

    if (donation.donatedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await Donation.findByIdAndDelete(id);
};