import { Request, Response, NextFunction } from 'express';
import * as eventService from '../services/event.service';
import { CreateEventInput, UpdateEventInput } from '../schemas/event.schema';

export const createEvent = async (req: Request<{}, {}, CreateEventInput>, res: Response, next: NextFunction) => {
    try {
        const createdById = res.locals.user._id;
        const event = await eventService.createEvent(req.body, createdById);
        console.log("Created event:", event);
        res.status(201).json({
            status: 'success',
            data: { event },
        });
    } catch (error) {
        next(error);
    }
};

export const getAllEvents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const events = await eventService.findAllEvents();
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            results: events.length,
            data: { events },
        });
    } catch (error) {
        next(error);
    }
};

export const getEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` to `any` to access the 'params' property.
        const event = await eventService.findEventById((req as any).params.id);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            data: { event },
        });
    } catch (error) {
        next(error);
    }
};

export const updateEvent = async (req: Request<{id: string}, {}, UpdateEventInput>, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` and `res` to `any` to access 'params', 'body', and 'locals'.
        const event = await eventService.updateEvent((req as any).params.id, (req as any).body, (res as any).locals.user);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            data: { event },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` and `res` to `any` to access 'params' and 'locals'.
        await eventService.deleteEvent((req as any).params.id, (res as any).locals.user);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};

export const rsvpForEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` and `res` to `any` to access 'params' and 'locals'.
        const event = await eventService.addParticipant((req as any).params.id, (res as any).locals.user._id);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            message: 'Successfully registered for the event.',
            data: { event },
        });
    } catch (error) {
        next(error);
    }
};

export const unregisterFromEvent = async (req: Request, res: Response, next: NextFunction) => {
    try {
        // FIX: Cast `req` and `res` to `any` to access 'params' and 'locals'.
        const event = await eventService.removeParticipant((req as any).params.id, (res as any).locals.user._id);
        // FIX: Cast `res` to `any` to access the 'status' property.
        (res as any).status(200).json({
            status: 'success',
            message: 'Successfully unregistered from the event.',
            data: { event },
        });
    } catch (error) {
        next(error);
    }
};