import { Request, Response, NextFunction } from 'express';
import { AppError, createErrorResponse } from '../utils/errors';
import { logger } from '../utils/logger';

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
  const error = createErrorResponse(err);

  if (error.statusCode >= 500) {
    logger.error(`[${req.method} ${req.path}] ${error.message}`, err);
  }

  res.status(error.statusCode).json({
    success: false,
    error: {
      message: error.message,
      code: error.code,
    },
  });
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    error: {
      message: 'Route not found',
      code: 'NOT_FOUND',
    },
  });
}
