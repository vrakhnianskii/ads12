import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { fromZodError } from 'zod-validation-error';

export const validateRequest = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error: any) {
      const validationError = fromZodError(error);
      res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: validationError.toString()
      });
    }
  };
};
