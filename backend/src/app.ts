import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './config/env';
import { PLANS, TOPUP_PACKS } from './config/constants';
import { errorHandler, notFoundHandler } from './middleware/error';
import { apiLimiter } from './middleware/rate-limit';
import authRouter from './modules/auth/auth.routes';
import usersRouter from './modules/users/users.routes';
import walletRouter from './modules/wallet/wallet.routes';
import creditsRouter from './modules/credits/credits.routes';
import simulationsRouter from './modules/simulations/simulations.routes';
import personasRouter from './modules/personas/personas.routes';
import analyticsRouter from './modules/analytics/analytics.routes';
import exportsRouter from './modules/exports/exports.routes';
import subscriptionsRouter from './modules/subscriptions/subscriptions.routes';
import adminRouter from './modules/admin/admin.routes';

export function createApp(): Express {
  const app = express();

  app.use(helmet());

  const allowedOrigins = new Set([
    env.FRONTEND_URL.replace(/\/+$/, ''),
    'https://frontend-hgoz.vercel.app',
    'http://localhost:3000',
    'http://localhost:3001',
  ]);

  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/+$/, '');
        if (allowedOrigins.has(cleanOrigin) || /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(cleanOrigin)) {
          return callback(null, true);
        }
        return callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(compression() as unknown as express.RequestHandler);
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ limit: '10mb', extended: true }));
  app.use(cookieParser());

  app.use('/api/', apiLimiter);

  app.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' });
  });

  const swaggerSpec = swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Market Trends AI API',
        version: '1.0.0',
        description: 'AI-powered Indian consumer research platform',
      },
      servers: [{ url: `http://localhost:${env.PORT}` }],
      components: {
        securitySchemes: {
          bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        },
      },
    },
    apis: ['./src/modules/**/*.ts'],
  });
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Mounted API routes
  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/wallet', walletRouter);
  app.use('/api/credits', creditsRouter);
  app.use('/api/simulations', simulationsRouter);
  app.use('/api/personas', personasRouter);
  app.use('/api/analytics', analyticsRouter);
  app.use('/api/exports', exportsRouter);
  app.use('/api/subscriptions', subscriptionsRouter);
  app.use('/api/admin', adminRouter);

  app.get('/api/plans', (_req: Request, res: Response) => {
    res.json({ plans: Object.values(PLANS), topupPacks: Object.values(TOPUP_PACKS) });
  });

  app.use(notFoundHandler);
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    errorHandler(err, req, res, next);
  });

  return app;
}
