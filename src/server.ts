import app from './app';
import config from './config';
import { toNodeHandler } from "better-auth/node";





async function main() {
  try {
    app.listen(config.port, () => {
      console.log(`✅ Server is running on port ${config.port}`);
    });
  } catch (err) {
    console.error('❌ Server startup error:', err);
    process.exit(1);
  }
}

main();
