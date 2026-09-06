import { Request, Response, NextFunction } from 'express';
import * as donationService from '../services/donation.service';
import AppError from '../utils/AppError';
import { CreateDonationInput, UpdateDonationInput } from '../schemas/donation.schema';

export const getDonations = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const donations = await donationService.findAllDonations();
        res.status(200).json({
            status: 'success',
            results: donations.length,
            data: { donations },
        });
    } catch (error) {
        next(error);
    }
};

export const createDonation = async (req: Request<{}, {}, CreateDonationInput>, res: Response, next: NextFunction) => {
    try {
        const donatedBy = res.locals.user._id;
        const donation = await donationService.createDonation(req.body, donatedBy);
        res.status(201).json({
            status: 'success',
            data: { donation },
        });
    } catch (error) {
        next(error);
    }
};

export const updateDonation = async (req: Request<{id: string}, {}, UpdateDonationInput>, res: Response, next: NextFunction) => {
    try {
        const donation = await donationService.updateDonation(req.params.id, req.body, res.locals.user);
        res.status(200).json({
            status: 'success',
            data: { donation },
        });
    } catch (error) {
        next(error);
    }
};

export const deleteDonation = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await donationService.deleteDonation(req.params.id, res.locals.user);
        res.status(204).json({
            status: 'success',
            data: null,
        });
    } catch (error) {
        next(error);
    }
};
