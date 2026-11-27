import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

async function startServer() {
  try {
    await connectDatabase();
    app.listen(env.port, () => {
      console.log(
        `Masala Tapri API listening on port ${env.port} (${env.nodeEnv})`
      );
      console.log(`CORS allowed origin(s): ${env.frontendUrl}`);
    });
  } catch (err) {
    console.error('Failed to start Masala Tapri API:', err.message);
    process.exit(1);
  }
}

startServer();
