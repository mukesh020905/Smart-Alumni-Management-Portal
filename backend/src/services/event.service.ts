import Event from '../models/event.model';
import AppError from '../utils/AppError';
import { CreateEventInput, UpdateEventInput } from '../schemas/event.schema';
import { IUser } from '../models/user.model';
import { UserRole } from '../types';
import * as notificationService from './notification.service';


export const createEvent = async (input: CreateEventInput, createdById: string) => {
    return Event.create({ ...input, createdBy: createdById });
};

export const findAllEvents = async () => {
    return Event.find().populate('createdBy', 'name profilePhotoUrl').sort('-date');
};

export const findEventById = async (id: string) => {
    const event = await Event.findById(id).populate('createdBy', 'name profilePhotoUrl').populate('participants', 'name profilePhotoUrl');
    if (!event) {
        throw new AppError('No event found with that ID', 404);
    }
    return event;
};

export const updateEvent = async (id: string, input: UpdateEventInput, user: IUser) => {
    const event = await findEventById(id);
    // FIX: Ensure IDs are compared as strings for permission checks.
    if (event.createdBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    
    Object.assign(event, input);
    await event.save();
    return event;
};

export const deleteEvent = async (id: string, user: IUser) => {
    const event = await findEventById(id);
    // FIX: Ensure IDs are compared as strings for permission checks.
    if (event.createdBy.toString() !== user._id.toString() && user.role !== UserRole.Admin) {
        throw new AppError('You do not have permission to perform this action', 403);
    }
    await Event.findByIdAndDelete(id);
};

export const addParticipant = async (eventId: string, userId: string) => {
    const event = await Event.findByIdAndUpdate(
        eventId,
        { $addToSet: { participants: userId } }, // $addToSet prevents duplicates
        { new: true }
    );
    if (!event) {
        throw new AppError('No event found with that ID', 404);
    }

    // Create a notification for the event creator
    await notificationService.createNotification({
        user: event.createdBy.toString(),
        fromUser: userId,
        type: 'EVENT_RSVP',
        message: `has RSVP'd for your event: "${event.title}".`,
        relatedData: { eventId: event._id },
    });


    return event;
};

export const removeParticipant = async (eventId: string, userId: string) => {
    const event = await Event.findByIdAndUpdate(
        eventId,
        { $pull: { participants: userId } },
        { new: true }
    );
     if (!event) {
        throw new AppError('No event found with that ID', 404);
    }
    return event;
};