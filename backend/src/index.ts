

import express, { Express, Request, Response, NextFunction, RequestHandler } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

import config from './config';
import logger from './utils/logger';
import AppError from './utils/AppError';
import { errorMiddleware } from './middlewares/error.middleware';
import apiRouter from './routes';

const app: Express = express();

// --- Middlewares ---
// FIX: Removed `as RequestHandler` cast to allow TypeScript to correctly infer middleware types and resolve overload errors.
app.use(express.json());
// FIX: Removed `as RequestHandler` cast to allow TypeScript to correctly infer middleware types and resolve overload errors.
app.use(express.urlencoded({ extended: true }));
// FIX: Removed `as RequestHandler` cast to allow TypeScript to correctly infer middleware types and resolve overload errors.
app.use(cors());
// FIX: Removed `as RequestHandler` cast to allow TypeScript to correctly infer middleware types and resolve overload errors.
app.use(helmet());
if (config.nodeEnv === 'development') {
  // FIX: Removed `as RequestHandler` cast to allow TypeScript to correctly infer middleware types and resolve overload errors.
  app.use(morgan('dev'));
}

// --- Swagger API Docs ---
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'AlumniConnect API',
            version: '1.0.0',
            description: 'API documentation for the AlumniConnect platform.',
        },
        servers: [{ url: `http://localhost:${config.port}/api` }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ['./src/routes/*.ts', './src/schemas/*.ts'],
};
const specs = swaggerJsdoc(swaggerOptions);
// FIX: Removed `as RequestHandler` cast from swaggerUi.setup. The spread of swaggerUi.serve and the setup function are correctly handled by Express's `app.use` without explicit typing.
app.use('/api-docs', ...swaggerUi.serve, swaggerUi.setup(specs));


// --- API Routes ---
app.use('/api', apiRouter);

// --- Health Check ---
app.get('/', (req: Request, res: Response) => {
  (res as any).status(200).json({ status: 'ok', message: 'AlumniConnect backend is running!' });
});


// --- Not Found Handler ---
app.all('*', (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Can't find ${(req as any).originalUrl} on this server!`, 404));
});

// --- Global Error Handler ---
app.use(errorMiddleware);

// --- Server Initialization ---
const startServer = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    logger.info('MongoDB connected successfully.');
    app.listen(config.port, () => {
      logger.info(`Server is running on http://localhost:${config.port}`);
    });
  } catch (error) {
    logger.error('Failed to connect to MongoDB', error);
    (process as any).exit(1);
  }
};

startServer();

export default app;