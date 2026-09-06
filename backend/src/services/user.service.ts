import User from '../models/user.model';
import AppError from '../utils/AppError';
import { UserProfile } from '../types';

export const findAllUsers = async () => {
    return User.find().populate('profile').select('+profilePhotoUrl');
};

export const findUserById = async (id: string) => {
    const user = await User.findById(id);
    if (!user) {
        throw new AppError('No user found with that ID', 404);
    }
    return user;
};

export const updateUserProfile = async (userId: string, profileData: UserProfile) => {
    const updateData: any = {
        profile: profileData,
        name: profileData.name,
        email: profileData.email,
    };

    if (profileData.profilePicture) {
        updateData.profilePhotoUrl = profileData.profilePicture;
    }

    const user = await User.findByIdAndUpdate(
        userId,
        { $set: updateData },
        { new: true, runValidators: true }
    );

    if (!user) {
        throw new AppError('No user found to update', 404);
    }
    return user;
};

export const toggleMentorStatus = async (userId: string) => {
    const user = await findUserById(userId);
    const newStatus = !user.profile.isMentor;
    user.profile.isMentor = newStatus;
    await user.save();
    return user;
}
