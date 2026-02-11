#!/usr/bin/env node

import { generatePrivateKey, privateKeyToAddress } from "viem/accounts";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, "..");

const privateKey = generatePrivateKey();
const address = privateKeyToAddress(privateKey);

console.log("\n✅ New wallet generated successfully!\n");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("📍 Public Address:");
console.log(`   ${address}\n`);
console.log("🔑 Private Key:");
console.log(`   ${privateKey}\n`);
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("\n⚠️  IMPORTANT: Keep your private key secure and never share it!\n");

const agentCardPath = join(projectRoot, "skills/split-pay/references/agent-card.json");
try {
  const agentCard = JSON.parse(readFileSync(agentCardPath, "utf-8"));
  agentCard.endpoints.wallet = address;
  writeFileSync(agentCardPath, JSON.stringify(agentCard, null, 2) + "\n");
  console.log("✅ Updated agent-card.json with new wallet address");
} catch (error) {
  console.error("❌ Failed to update agent-card.json:", error);
  process.exit(1);
}

const envPath = join(projectRoot, ".env");

let envContent = "";
if (existsSync(envPath)) {
  envContent = readFileSync(envPath, "utf-8");
}

if (envContent.includes("AGENT_PRIVATE_KEY=")) {
  envContent = envContent.replace(
    /AGENT_PRIVATE_KEY=.*/,
    `AGENT_PRIVATE_KEY=${privateKey}`
  );
} else {
  envContent += `\nAGENT_PRIVATE_KEY=${privateKey}\n`;
}

try {
  writeFileSync(envPath, envContent.trim() + "\n");
  console.log("✅ Updated .env with AGENT_PRIVATE_KEY");
} catch (error) {
  console.error("❌ Failed to update .env:", error);
  console.log("\n⚠️  Please manually add to .env:");
  console.log(`   AGENT_PRIVATE_KEY=${privateKey}`);
  process.exit(1);
}

console.log("\n✨ Wallet setup complete!\n");
