import { Request, Response, NextFunction } from 'express';
import { promisify } from 'util';
import jwt from 'jsonwebtoken';
import User from '../models/user.model';
import AppError from '../utils/AppError';
import config from '../config';
import { UserRole } from '../types';

export const authMiddleware = (...roles: UserRole[]) => async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    // Verify token
    const decoded: any = jwt.verify(token, config.jwt.secret);

    // Check if user still exists
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('The user belonging to this token does no longer exist.', 401));
    }
    
    // Check if user is active
    if (currentUser.status !== 'Active') {
        return next(new AppError('This user account has been deactivated.', 401));
    }

    // Check if user has required role
    if (roles.length > 0 && !roles.includes(currentUser.role)) {
        return next(new AppError('You do not have permission to perform this action.', 403));
    }


    // Grant access to protected route
    res.locals.user = currentUser;
    next();
  } catch (error) {
    next(error);
  }
};