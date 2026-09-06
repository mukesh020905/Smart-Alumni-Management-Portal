import { Request, Response, NextFunction } from 'express';
import * as jobService from '../services/job.service';
import AppError from '../utils/AppError';
import { CreateJobInput, UpdateJobInput } from '../schemas/job.schema';

export const getJobs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jobs = await jobService.findAllJobs();
        res.status(200).json({
            status: 'success',
            results: jobs.length,
            data: { jobs },
        });
    } catch (error) {
        next(error);
    }
};

export const createJob = async (req: Request<{}, {}, CreateJobInput>, res: Response, next: NextFunction) => {
    try {
        const postedBy = res.locals.user._id;
        const job = await jobService.createJob(req.body, postedBy);
        res.status(201).json({
            status: 'success',
            data: { job },
        });
    } catch (error) {
        next(error);
    }
};

export const updateJob = async (req: Request<{id: string}, {}, UpdateJobInput>, res: Response, next: NextFunction) => {
    try {
        const job = await jobService.updateJob(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { job },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteJob = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await jobService.deleteJob(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};
