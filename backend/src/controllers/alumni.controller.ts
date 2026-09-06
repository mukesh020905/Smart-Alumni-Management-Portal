import { Request, Response, NextFunction } from 'express';
// import * as alumniService from '../services/alumni.service';

// Example of an alumni-specific controller function
/*
export const postJob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const alumniId = res.locals.user._id;
        const job = await alumniService.createJobPosting(req.body, alumniId);
        res.status(201).json({
            status: 'success',
            data: { job },
        });
    } catch (error) {
        next(error);
    }
};

export const registerAsMentor = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const alumniId = res.locals.user._id;
        const updatedUser = await alumniService.toggleMentorStatus(alumniId, true);
        res.status(200).json({
            status: 'success',
            data: { user: updatedUser },
        });
    } catch (error) {
        next(error);
    }
}
*/
