import { startUpkeepTask } from "./tasks/upkeepTask.js";
import { logger } from "./utils/logger.js";

async function main() {
  logger.info("🚀 Starting DeedLink Cron Service...");
  await startUpkeepTask();
}

main().catch((err) => {
  logger.error(`Service failed to start: ${err.message}`);
});
