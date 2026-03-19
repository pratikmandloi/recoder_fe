import "dotenv/config";
import { app } from "./app.js";
import { connectMongo } from "./lib/mongo.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";
import { ensureBucket } from "./lib/storage.js";

const bootstrap = async () => {
  await connectMongo();
  await ensureBucket();
  app.listen(env.API_PORT, () => {
    logger.info({ port: env.API_PORT }, "api-server listening");
  });
};

bootstrap().catch((error) => {
  logger.error({ error }, "failed to bootstrap api");
  process.exit(1);
});
