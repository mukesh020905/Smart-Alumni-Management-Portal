import Mentorship, { IMentorship } from '../models/mentorship.model';
import AppError from '../utils/AppError';
import { CreateMentorshipInput, UpdateMentorshipInput } from '../schemas/mentorship.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const createMentorship = async (input: CreateMentorshipInput) => {
    return Mentorship.create(input);
};

export const findAllMentorships = async () => {
    const mentorships = await Mentorship.find().populate('mentorId', 'name profilePhotoUrl').populate('menteeId', 'name profilePhotoUrl');
    console.log("Fetched mentorships:", mentorships);
    return mentorships;
};

export const findMentorshipById = async (id: string) => {
    const mentorship = await Mentorship.findById(id).populate('mentorId', 'name profilePhotoUrl').populate('menteeId', 'name profilePhotoUrl');
    if (!mentorship) {
        throw new AppError('No mentorship found with that ID', 404);
    }
    return mentorship;
};

export const updateMentorship = async (id: string, input: UpdateMentorshipInput, user: IUser) => {
    const mentorship = await findMentorshipById(id);

    if (mentorship.mentorId.toString() !== user._id.toString() && mentorship.menteeId.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(mentorship, input);
    await mentorship.save();
    return mentorship;
};

export const deleteMentorship = async (id: string, user: IUser) => {
    const mentorship = await findMentorshipById(id);

    if (mentorship.mentorId.toString() !== user._id.toString() && mentorship.menteeId.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await Mentorship.findByIdAndDelete(id);
};

export const addMessage = async (mentorshipId: string, senderId: string, text: string) => {
    const mentorship = await findMentorshipById(mentorshipId);

    const newMessage = {
        senderId,
        text,
        timestamp: new Date(),
    };

    mentorship.messages.push(newMessage as any); // FIX: Cast to any for now
    await mentorship.save();
    return mentorship;
};