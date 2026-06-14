import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { database } from "./config/database.js";

/**
 * Application entrypoint. Connects infrastructure, then starts the HTTP server.
 *
 * NOTE: The DB connection is best-effort for this scaffold — the in-memory
 * vendor repository works without Mongo, so the server still boots if MONGODB_URI
 * points nowhere yet. Swap repositories to Mongoose to make the connection required.
 */
async function bootstrap(): Promise<void> {
  try {
    await database.connect();
  } catch (err) {
    console.warn(
      "[startup] Could not connect to MongoDB (continuing with in-memory store):",
      err instanceof Error ? err.message : err,
    );
  }

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[startup] CraveRadar API listening on http://localhost:${env.port}`);
  });
}

void bootstrap();
