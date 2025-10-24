import cron from "node-cron";
import { ethers } from "ethers";
import { CONFIG } from "../config";
import { logger } from "../utils/logger";
import deedAutomationAbi from "../abi/DeedAutomation.json";

export const startUpkeepTask = async (): Promise<void> => {
  const provider = new ethers.JsonRpcProvider(CONFIG.RPC_URL);
  const wallet = new ethers.Wallet(CONFIG.PRIVATE_KEY, provider);
  const contract = new ethers.Contract(CONFIG.CONTRACT_ADDRESS, deedAutomationAbi.abi, wallet);

  logger.info("Upkeep task initialized");

  cron.schedule("*/1 * * * *", async () => {
    try {
      logger.info("Checking upkeep...");
      const [upkeepNeeded]: [boolean] = await contract.checkUpkeep("0x");

      if (upkeepNeeded) {
        const tx = await contract.performUpkeep("0x");
        await tx.wait();
        logger.info(`Performed upkeep. TX: ${tx.hash}`);
      } else {
        logger.info("No upkeep needed.");
      }
    } catch (error: any) {
      logger.error(`Upkeep task failed: ${error.message}`);
    }
  });
};
