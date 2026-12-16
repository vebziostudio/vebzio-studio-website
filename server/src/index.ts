import { createAppServer } from './app.js';
import { loadConfig } from './config/env.js';
import { StructuredLogger } from './utils/logger.js';

const config = loadConfig();
const logger = new StructuredLogger(false);
const bundle = createAppServer(config);

bundle.server.listen(config.port, () => {
  logger.info('server_started', {
    port: config.port,
    nodeEnv: config.nodeEnv,
    dbEngine: config.dbEngine
  });
});

async function shutdown(signal: string) {
  logger.info('server_shutdown_initiated', { signal });
  await bundle.close();
  process.exit(0);
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));

