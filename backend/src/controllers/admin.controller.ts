import { Request, Response, NextFunction } from 'express';
import User from '../models/user.model';
import AppError from '../utils/AppError';
import { PlatformSettings } from '../types';

// Mock platform settings for now
let platformSettings: PlatformSettings = {
    isRegistrationEnabled: true,
    requireEventApproval: true,
    requireJobApproval: true,
    isMaintenanceMode: false,
};

export const getSettings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.status(200).json({
            status: 'success',
            data: {
                settings: platformSettings,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const updateSettings = async (req: Request<{}, {}, Partial<PlatformSettings>>, res: Response, next: NextFunction) => {
    try {
        platformSettings = { ...platformSettings, ...req.body };
        res.status(200).json({
            status: 'success',
            data: {
                settings: platformSettings,
            },
        });
    } catch (error) {
        next(error);
    }
};

export const getAuditLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.status(200).json({
            status: 'success',
            data: {
                logs: []
            },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return next(new AppError('No user found with that ID', 404));
        }

        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!user) {
            return next(new AppError('No user found with that ID', 404));
        }

        res.status(200).json({
            status: 'success',
            data: {
                user,
            },
        });
    } catch (error) {
        next(error);
    }
};
