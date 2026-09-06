import { Request, Response, NextFunction } from 'express';
import * as resourceService from '../services/resource.service';
import AppError from '../utils/AppError';
import { CreateResourceInput, UpdateResourceInput } from '../schemas/resource.schema';

export const getResources = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const resources = await resourceService.findAllResources();
        res.status(200).json({
            status: 'success',
            results: resources.length,
            data: { resources },
        });
    } catch (error) {
        next(error);
    }
};

export const createResource = async (req: Request<{}, {}, CreateResourceInput>, res: Response, next: NextFunction) => {
    try {
        const postedBy = res.locals.user._id;
        const resource = await resourceService.createResource(req.body, postedBy);
        res.status(201).json({
            status: 'success',
            data: { resource },
        });
    } catch (error) {
        next(error);
    }
};

export const updateResource = async (req: Request<{id: string}, {}, UpdateResourceInput>, res: Response, next: NextFunction) => {
    try {
        const resource = await resourceService.updateResource(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { resource },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteResource = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await resourceService.deleteResource(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};
