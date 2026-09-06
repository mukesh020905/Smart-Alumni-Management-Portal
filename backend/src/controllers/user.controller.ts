import { Request, Response, NextFunction } from 'express';
import * as userService from '../services/user.service';
import { UserProfile } from '../types';

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await userService.findAllUsers();
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            results: users.length,
            data: { users },
        });
    } catch (error) {
        next(error);
    }
};

export const getUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` to `any` to access the 'params' property.
        const user = await userService.findUserById((req as any).params.id);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            data: { user },
        });
    } catch (error) {
        next(error);
    }
};

export const updateMyProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (res as any).locals.user._id;
        
        const profileData = JSON.parse(req.body.profile);

        if (req.file) {
            profileData.profilePicture = `/img/users/${req.file.filename}`;
        }

        const updatedUser = await userService.updateUserProfile(userId, profileData);
        
        (res as any).status(200).json({
            status: 'success',
            data: {
                user: updatedUser,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const toggleMentorStatus = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (res as any).locals.user._id;
        const updatedUser = await userService.toggleMentorStatus(userId);
        (res as any).status(200).json({
            status: 'success',
            data: {
                user: updatedUser,
            },
        });
    } catch (error) {
        next(error);
    }
}
