import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  statusCode: number;
  
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (err: Error | AppError, req: Request, res: Response, next: NextFunction) => {
  // Handle known application errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message
    });
  }

  // Handle database errors
  if ((err as any).code) {
    const dbError = err as any;
    
    // Duplicate key error
    if (dbError.code === '23505') {
      return res.status(409).json({
        status: 'error',
        message: 'Resource already exists'
      });
    }
    
    // Foreign key violation
    if (dbError.code === '23503') {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid reference to related resource'
      });
    }
    
    // Not null violation
    if (dbError.code === '23502') {
      return res.status(400).json({
        status: 'error',
        message: 'Required field is missing'
      });
    }
  }

  // Log error in development
  if (process.env.NODE_ENV !== 'production') {
    console.error('ERROR:', err);
  }
  
  // Generic error response
  res.status(500).json({
    status: 'error',
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message
  });
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
