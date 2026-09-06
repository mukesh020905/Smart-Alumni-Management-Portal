import ResearchOpportunity, { IResearchOpportunity } from '../models/researchOpportunity.model';
import AppError from '../utils/AppError';
import { CreateResearchOpportunityInput, UpdateResearchOpportunityInput } from '../schemas/researchOpportunity.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const createResearchOpportunity = async (input: CreateResearchOpportunityInput, facultySupervisor: string) => {
    return ResearchOpportunity.create({ ...input, facultySupervisor });
};

export const findAllResearchOpportunities = async () => {
    return ResearchOpportunity.find().populate('facultySupervisor', 'name').sort('-postedDate');
};

export const findResearchOpportunityById = async (id: string) => {
    const opportunity = await ResearchOpportunity.findById(id).populate('facultySupervisor', 'name');
    if (!opportunity) {
        throw new AppError('No research opportunity found with that ID', 404);
    }
    return opportunity;
};

export const updateResearchOpportunity = async (id: string, input: UpdateResearchOpportunityInput, user: IUser) => {
    const opportunity = await findResearchOpportunityById(id);

    if (opportunity.facultySupervisor.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(opportunity, input);
    await opportunity.save();
    return opportunity;
};

export const deleteResearchOpportunity = async (id: string, user: IUser) => {
    const opportunity = await findResearchOpportunityById(id);

    if (opportunity.facultySupervisor.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await ResearchOpportunity.findByIdAndDelete(id);
};