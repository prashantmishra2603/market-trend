import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AppError, ErrorCodes } from '../utils/errors';
import { JWTPayload, AuthRequest } from '../types';

declare global {
  namespace Express {
    interface Request {
      auth?: AuthRequest;
    }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractToken(req);
    if (!token) {
      throw new AppError(401, 'No token provided', ErrorCodes.UNAUTHORIZED);
    }

    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET) as JWTPayload;
    req.auth = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError(401, 'Token expired', ErrorCodes.UNAUTHORIZED));
    }
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new AppError(401, 'Invalid token', ErrorCodes.UNAUTHORIZED));
    }
    next(error);
  }
}

export function adminMiddleware(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role !== 'admin') {
    return next(new AppError(403, 'Admin access required', ErrorCodes.FORBIDDEN));
  }
  next();
}

function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  return req.cookies?.accessToken || null;
}
