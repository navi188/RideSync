import { createApp } from './app.js';
import { connectToDatabase } from './config/db.js';
import { env } from './config/env.js';

async function startServer() {
  try {
    await connectToDatabase(env.mongodbUri);

    const app = createApp();
    app.listen(env.port, () => {
      console.log(`RideSync backend listening on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start backend:', error.message);
    process.exit(1);
  }
}

startServer();
