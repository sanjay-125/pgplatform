import express from 'express';
import cors from 'cors';
import { config } from './config.ts';
import { registerAllRoutes } from './routes/index.ts';
import { errorHandler, notFoundHandler, registerIdParamValidation } from './http/middleware.ts';
import { apiVersionHeader, requestContext } from './http/requestContext.ts';

export function createApp() {
  const app = express();

  app.set('trust proxy', config.TRUST_PROXY ? 1 : false);
  app.use(requestContext);
  app.use(cors({ origin: config.CORS_ORIGINS }));
  app.use(express.json({ limit: '100kb' }));

  const api = express.Router();
  registerIdParamValidation(api);
  registerAllRoutes(api);
  app.use('/api/v1', apiVersionHeader('1'), api);
  // Legacy alias: identical behaviour, kept for existing clients.
  app.use('/api', api);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
