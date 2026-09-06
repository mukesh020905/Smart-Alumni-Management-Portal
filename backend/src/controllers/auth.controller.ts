import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/auth.service';
import { SignupInput, LoginInput } from '../schemas/auth.schema';
import AppError from '../utils/AppError';

export const signup = async (req: Request<{}, {}, SignupInput>, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await authService.signupUser(req.body);
    res.status(201).json({
      status: 'success',
      token,
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request<{}, {}, LoginInput>, res: Response, next: NextFunction) => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    res.status(200).json({
      status: 'success',
      token,
      data: {
          user,
      },
    });
  } catch (error) {
    next(error);
  }
};


export const getMe = (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = res.locals.user;
        if (!user) {
            return next(new AppError('User not found in session', 401));
        }
        res.status(200).json({
            status: 'success',
            data: {
                user,
            }
        });
    } catch(error) {
        next(error);
    }
};