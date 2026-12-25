import { env } from './config/env';
import { connectDB } from './config/database';
import { connectRedis } from './config/redis';
import { createApp } from './app';
import { logger } from './utils/logger';

async function startServer() {
  try {
    await connectDB();
    await connectRedis(); // non-fatal if unavailable

    const app = createApp();
    const PORT = parseInt(env.PORT);

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
      logger.info(`📚 API docs at http://localhost:${PORT}/api-docs`);
      logger.info(`🏥 Health at http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
