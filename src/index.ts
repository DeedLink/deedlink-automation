import { startUpkeepTask } from "./tasks/upkeepTask";
import { logger } from "./utils/logger";

async function main() {
  logger.info("🚀 Starting DeedLink Cron Service...");
  await startUpkeepTask();
}

main().catch((err: any) => {
  logger.error(`Service failed to start: ${err.message}`);
});
