#!/usr/bin/env node
/**
 * Test script for identity lookup functionality
 * 
 * Usage:
 *   npm run test-identity <username>
 * 
 * Example:
 *   npm run test-identity @bob
 *   npm run test-identity bob
 */

import { getAgentByUsername } from "../skills/split-pay/scripts/identity.js";
import { config } from "dotenv";

config();

async function main() {
  const username = process.argv[2];

  if (!username) {
    console.error("Usage: npm run test-identity <username>");
    console.error("Example: npm run test-identity @bob");
    process.exit(1);
  }

  try {
    console.log(`\n🔍 Looking up identity for: ${username}\n`);
    console.log("⏳ Querying ERC-8004 Identity Registry...\n");

    const walletAddress = await getAgentByUsername(username);

    console.log("✅ Identity lookup successful!\n");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📋 IDENTITY DETAILS");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`👤 Username: ${username.startsWith("@") ? username : `@${username}`}`);
    console.log(`📍 Wallet Address: ${walletAddress}\n`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  } catch (error) {
    console.error("\n❌ Error looking up identity:");
    if (error instanceof Error) {
      console.error(`   ${error.message}`);
      
      if (error.message.includes("revert") || error.message.includes("execution reverted")) {
        console.error("\n💡 This might mean:");
        console.error("   - The username is not registered on ERC-8004");
        console.error("   - The contract address might be incorrect");
        console.error("   - You might be on the wrong network (mainnet vs testnet)");
      }
      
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
