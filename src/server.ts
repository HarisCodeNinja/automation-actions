import http from 'http';
import { app } from './app';
import { env } from './config/env';
import './config/db';
import logger from './logger';
import { registerAutomations } from './automations';

const server = http.createServer(app);

server.on('error', (err) => {
  logger.error(err);
});

registerAutomations();

server.listen(env.PORT, () => {
  logger.info(`Server running on http://localhost:${env.PORT}`);
});
