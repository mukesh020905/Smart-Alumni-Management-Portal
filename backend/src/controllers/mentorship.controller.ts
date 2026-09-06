import { Request, Response, NextFunction } from 'express';
import * as mentorshipService from '../services/mentorship.service';
import AppError from '../utils/AppError';
import { CreateMentorshipInput, UpdateMentorshipInput } from '../schemas/mentorship.schema';

export const getMentorships = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const mentorships = await mentorshipService.findAllMentorships();
        res.status(200).json({
            status: 'success',
            results: mentorships.length,
            data: { mentorships },
        });
    } catch (error) {
        next(error);
    }
};

export const createMentorship = async (req: Request<{}, {}, CreateMentorshipInput>, res: Response, next: NextFunction) => {
    try {
        const mentorship = await mentorshipService.createMentorship(req.body);
        res.status(201).json({
            status: 'success',
            data: { mentorship },
        });
    } catch (error) {
        next(error);
    }
};

export const updateMentorship = async (req: Request<{id: string}, {}, UpdateMentorshipInput>, res: Response, next: NextFunction) => {
    try {
        const mentorship = await mentorshipService.updateMentorship(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { mentorship },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteMentorship = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await mentorshipService.deleteMentorship(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

export const sendMessage = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { text } = req.body;
        const senderId = res.locals.user._id;
        const mentorship = await mentorshipService.addMessage(req.params.id, senderId, text);
        res.status(200).json({
            status: 'success',
            data: { mentorship },
        });
    } catch (error) {
        next(error);
    }
};
