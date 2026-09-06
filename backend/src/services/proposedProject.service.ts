import ProposedProject, { IProposedProject } from '../models/proposedProject.model';
import AppError from '../utils/AppError';
import { ProposeProjectInput, UpdateProposedProjectInput } from '../schemas/proposedProject.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const proposeProject = async (input: ProposeProjectInput, proposedBy: string) => {
    return ProposedProject.create({ ...input, proposedBy });
};

export const findAllProposedProjects = async () => {
    return ProposedProject.find().populate('proposedBy', 'name').sort('-createdAt');
};

export const findProposedProjectById = async (id: string) => {
    const project = await ProposedProject.findById(id).populate('proposedBy', 'name');
    if (!project) {
        throw new AppError('No proposed project found with that ID', 404);
    }
    return project;
};

export const updateProposedProject = async (id: string, input: UpdateProposedProjectInput, user: IUser) => {
    const project = await findProposedProjectById(id);

    if (project.proposedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(project, input);
    await project.save();
    return project;
};

export const deleteProposedProject = async (id: string, user: IUser) => {
    const project = await findProposedProjectById(id);

    if (project.proposedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await ProposedProject.findByIdAndDelete(id);
};

export const updateProjectStatus = async (id: string, status: 'approved' | 'rejected') => {
    const project = await findProposedProjectById(id);
    project.status = status;
    await project.save();
    return project;
};