import { Request, Response, NextFunction } from 'express';
import * as researchOpportunityService from '../services/researchOpportunity.service';
import AppError from '../utils/AppError';
import { CreateResearchOpportunityInput, UpdateResearchOpportunityInput } from '../schemas/researchOpportunity.schema';

export const getResearchOpportunities = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opportunities = await researchOpportunityService.findAllResearchOpportunities();
        res.status(200).json({
            status: 'success',
            results: opportunities.length,
            data: { opportunities },
        });
    } catch (error) {
        next(error);
    }
};

export const createResearchOpportunity = async (req: Request<{}, {}, CreateResearchOpportunityInput>, res: Response, next: NextFunction) => {
    try {
        const facultySupervisor = res.locals.user._id;
        const opportunity = await researchOpportunityService.createResearchOpportunity(req.body, facultySupervisor);
        res.status(201).json({
            status: 'success',
            data: { opportunity },
        });
    } catch (error) {
        next(error);
    }
};

export const updateResearchOpportunity = async (req: Request<{id: string}, {}, UpdateResearchOpportunityInput>, res: Response, next: NextFunction) => {
    try {
        const opportunity = await researchOpportunityService.updateResearchOpportunity(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { opportunity },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteResearchOpportunity = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await researchOpportunityService.deleteResearchOpportunity(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};
