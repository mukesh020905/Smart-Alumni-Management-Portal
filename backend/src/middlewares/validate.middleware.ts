import { Request, Response, NextFunction } from 'express';
// FIX: Replace deprecated/incorrect 'AnyZodObject' with 'ZodObject'.
import { z, ZodObject } from 'zod';

// FIX: Update schema type from 'AnyZodObject' to a generic 'ZodObject'.
export const validate = (schema: ZodObject<any>) => (req: Request, res: Response, next: NextFunction) => {
  try {
    // FIX: Cast `req` to `any` to access the 'body' property.
    schema.parse((req as any).body);
    next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      // FIX: Cast `res` to `any` to access the 'status' property.
      return (res as any).status(400).json({
        status: 'fail',
        // FIX: Zod v3 uses 'issues' instead of 'errors'.
        errors: error.issues,
      });
    }
    next(error);
  }
};