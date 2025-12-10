import express, {Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { env } from './config/env';
import { errors as celebrateErrors } from 'celebrate';
import rateLimit from 'express-rate-limit';
import { prefixRoutes } from './util/routeConfig';
import { defaultRoutes } from './config/routes/defaultRoutes';
import { QueryTypes } from 'sequelize';
import { sequelize } from './config/db';


import { errorHandler } from './middleware/errorHandler';
import { setupSwagger } from './config/swagger';



// Set process timezone early before any date operations
if (env.TZ) {
  process.env.TZ = env.TZ;
}



const app: Express = express();

// Core middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan(env.ENVIRONMENT === 'production' ? 'combined' : 'dev'));

// Static files
app.use('/public', cors(), express.static(path.join(__dirname, 'public'), {
  setHeaders: (res: Response) => {
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    res.setHeader('Access-Control-Allow-Origin', env.CORS_ORIGINS);
  },
}));

// Health check
app.get('/health', async (_req: Request, res: Response) => {
  // get timezone form database
const dbTimeZone = await sequelize.query("SELECT current_setting('timezone') as timezone", {
  type: QueryTypes.SELECT,
});

  // Format date in the configured timezone
  const now = new Date();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  // Format local time in ISO-like format (YYYY-MM-DDTHH:mm:ss)
  const localTimeISO = now.toLocaleString('sv-SE', { 
    timeZone: timeZone 
  }).replace(' ', 'T');

  res.json({ 
    status: 'OK', 
    utcTime: now.toISOString(), // UTC time (ISO format)
    localTime: localTimeISO, // Local time in configured timezone (ISO-like format)
    timestamp: Date.now(), 
    envTimeZone: env.TZ,
    appTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    processTimeZone: process.env.TZ,
    database: 'POSTGRESQL', 
    dbTimeZone: (dbTimeZone[0] as { timezone: string }).timezone
  });
});

// Rate limiter (basic)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
});
app.use(limiter);
// Register default routes
    defaultRoutes.forEach(routeConfig => {
      const configuredRouters = prefixRoutes(routeConfig);
      configuredRouters.forEach(router => {
        app.use(routeConfig.path, router);
      });
    });

// Celebrate validation error formatting
app.use(celebrateErrors());

// Setup Swagger docs
setupSwagger(app);

// Global error handler – always last middleware before server.listen
app.use(errorHandler);

export { app };