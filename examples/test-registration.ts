#!/usr/bin/env node
/**
 * Test script for agent registration transaction building
 * 
 * Usage:
 *   npm run test-registration
 * 
 * This builds a registration transaction but does NOT send it.
 * You can inspect the transaction data before signing and broadcasting.
 */

import { buildRegisterAgentTx } from "../skills/split-pay/scripts/identity.js";
import { ERC8004_IDENTITY_REGISTRY } from "../lib/constants.js";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { config } from "dotenv";

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, "..");

async function main() {
  try {
    console.log("\n🔨 Building agent registration transaction...\n");

    const agentCardPath = join(projectRoot, "skills/split-pay/references/agent-card.json");
    const agentCard = JSON.parse(readFileSync(agentCardPath, "utf-8"));

    const walletAddress = agentCard.endpoints.wallet;
    
    if (!walletAddress || walletAddress === "0x0000000000000000000000000000000000000000") {
      console.error("❌ Error: Wallet address not set in agent-card.json");
      console.error("   Run 'npm run create-wallet' first to generate a wallet");
      process.exit(1);
    }

    const registrationParams = {
      wallet: walletAddress as `0x${string}`,
      agentId: "split-pay-v1",
      metadataURI: "ipfs://QmXxXxXx...", // TODO: Upload agent-card.json to IPFS
      a2aEndpoint: agentCard.endpoints.a2a,
    };

    console.log("📋 Registration Parameters:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`📍 Wallet: ${registrationParams.wallet}`);
    console.log(`🆔 Agent ID: ${registrationParams.agentId}`);
    console.log(`📄 Metadata URI: ${registrationParams.metadataURI}`);
    console.log(`🔗 A2A Endpoint: ${registrationParams.a2aEndpoint}\n`);

    const txData = buildRegisterAgentTx(registrationParams);

    console.log("✅ Transaction data built successfully!\n");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📦 TRANSACTION DATA");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`🎯 To Address: ${txData.to}`);
    console.log(`📝 Calldata: ${txData.data}\n`);
    console.log(`📍 Registry Address: ${ERC8004_IDENTITY_REGISTRY}\n`);
    
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("⚠️  NOTE: This transaction is NOT sent automatically");
    console.log("   You need to sign and broadcast it manually using:");
    console.log("   - A wallet (MetaMask, etc.)");
    console.log("   - Celo CLI");
    console.log("   - Or your own signing logic\n");
    
    console.log("💡 Next steps:");
    console.log("   1. Review the transaction data above");
    console.log("   2. Sign the transaction with your wallet");
    console.log("   3. Broadcast to Celo network");
    console.log("   4. Verify on 8004scan.io\n");
  } catch (error) {
    console.error("\n❌ Error building registration transaction:");
    if (error instanceof Error) {
      console.error(`   ${error.message}`);
      if (error.stack) {
        console.error("\nStack trace:");
        console.error(error.stack);
      }
    } else {
      console.error(error);
    }
    process.exit(1);
  }
}

main();
