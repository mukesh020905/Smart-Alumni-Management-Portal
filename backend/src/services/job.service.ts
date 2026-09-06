import Job, { IJob } from '../models/job.model';
import AppError from '../utils/AppError';
import { CreateJobInput, UpdateJobInput } from '../schemas/job.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const createJob = async (input: CreateJobInput, postedBy: string) => {
    return Job.create({ ...input, postedBy });
};

export const findAllJobs = async () => {
    return Job.find().populate('postedBy', 'name').sort('-postedDate');
};

export const findJobById = async (id: string) => {
    const job = await Job.findById(id).populate('postedBy', 'name');
    if (!job) {
        throw new AppError('No job found with that ID', 404);
    }
    return job;
};

export const updateJob = async (id: string, input: UpdateJobInput, user: IUser) => {
    const job = await findJobById(id);

    if (job.postedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(job, input);
    await job.save();
    return job;
};

export const deleteJob = async (id: string, user: IUser) => {
    const job = await findJobById(id);

    if (job.postedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await Job.findByIdAndDelete(id);
};