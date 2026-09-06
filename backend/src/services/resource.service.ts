import Resource, { IResource } from '../models/resource.model';
import AppError from '../utils/AppError';
import { CreateResourceInput, UpdateResourceInput } from '../schemas/resource.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';

export const createResource = async (input: CreateResourceInput, postedBy: string) => {
    return Resource.create({ ...input, postedBy });
};

export const findAllResources = async () => {
    return Resource.find().populate('postedBy', 'name').sort('-postedDate');
};

export const findResourceById = async (id: string) => {
    const resource = await Resource.findById(id).populate('postedBy', 'name');
    if (!resource) {
        throw new AppError('No resource found with that ID', 404);
    }
    return resource;
};

export const updateResource = async (id: string, input: UpdateResourceInput, user: IUser) => {
    const resource = await findResourceById(id);

    if (resource.postedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(resource, input);
    await resource.save();
    return resource;
};

export const deleteResource = async (id: string, user: IUser) => {
    const resource = await findResourceById(id);

    if (resource.postedBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await Resource.findByIdAndDelete(id);
};