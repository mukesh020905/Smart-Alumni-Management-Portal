import { Request, Response, NextFunction } from 'express';
import * as proposedProjectService from '../services/proposedProject.service';
import AppError from '../utils/AppError';
import { ProposeProjectInput, UpdateProposedProjectInput } from '../schemas/proposedProject.schema';

export const getProposedProjects = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const projects = await proposedProjectService.findAllProposedProjects();
        res.status(200).json({
            status: 'success',
            results: projects.length,
            data: { projects },
        });
    } catch (error) {
        next(error);
    }
};

export const proposeProject = async (req: Request<{}, {}, ProposeProjectInput>, res: Response, next: NextFunction) => {
    try {
        const proposedBy = res.locals.user._id;
        const project = await proposedProjectService.proposeProject(req.body, proposedBy);
        res.status(201).json({
            status: 'success',
            data: { project },
        });
    } catch (error) {
        next(error);
    }
};

export const updateProposedProject = async (req: Request<{id: string}, {}, UpdateProposedProjectInput>, res: Response, next: NextFunction) => {
    try {
        const project = await proposedProjectService.updateProposedProject(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { project },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteProposedProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await proposedProjectService.deleteProposedProject(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

export const approveProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const project = await proposedProjectService.updateProjectStatus(req.params.id, 'approved');
        res.status(200).json({
            status: 'success',
            data: { project },
        });
    } catch (error) {
        next(error);
    }
};

export const rejectProject = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const project = await proposedProjectService.updateProjectStatus(req.params.id, 'rejected');
        res.status(200).json({
            status: 'success',
            data: { project },
        });
    } catch (error) {
        next(error);
    }
};
