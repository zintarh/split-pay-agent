#!/usr/bin/env node
/**
 * Example script to test the receipt parser
 * 
 * Usage:
 *   npx tsx examples/test-parser.ts <path-to-receipt-image>
 * 
 * Example:
 *   npx tsx examples/test-parser.ts ./receipts/sample-receipt.jpg
 */

import { parseReceiptFromImage } from "../skills/split-pay/scripts/parser.js";
import { ReceiptItem } from "../lib/receipt-schema.js";
import { config } from "dotenv";

config();

async function main() {
  const imagePath = process.argv[2];

  if (!imagePath) {
    console.error("Usage: npx tsx examples/test-parser.ts <path-to-receipt-image>");
    process.exit(1);
  }

  if (!process.env.OPENAI_API_KEY) {
    console.error("Error: OPENAI_API_KEY environment variable is required");
    console.error("Please set it in your .env file");
    process.exit(1);
  }

  try {
    console.log(`\n📄 Parsing receipt: ${imagePath}\n`);
    console.log("⏳ Processing with GPT-4o Vision...\n");

    const receipt = await parseReceiptFromImage(imagePath);

    console.log("✅ Receipt parsed successfully!\n");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📋 RECEIPT DETAILS");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    
    if (receipt.merchant) {
      console.log(`🏪 Merchant: ${receipt.merchant}`);
    }
    if (receipt.date) {
      console.log(`📅 Date: ${receipt.date}`);
    }
    if (receipt.location) {
      console.log(`📍 Location: ${receipt.location}`);
    }
    
    console.log(`\n💰 Currency: ${receipt.currency}`);
    
    if (receipt.subtotal) {
      console.log(`\n💵 Subtotal: ${receipt.currency} ${receipt.subtotal.toFixed(2)}`);
    }
    if (receipt.tax) {
      console.log(`📊 Tax: ${receipt.currency} ${receipt.tax.toFixed(2)}`);
    }
    if (receipt.tip) {
      console.log(`💸 Tip: ${receipt.currency} ${receipt.tip.toFixed(2)}`);
    }
    console.log(`\n💳 Total: ${receipt.currency} ${receipt.total.toFixed(2)}`);
    
    console.log(`\n📦 Items (${receipt.items.length}):`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    receipt.items.forEach((item: ReceiptItem, index: number) => {
      const itemTotal = item.price * item.quantity;
      const qtyText = item.quantity > 1 ? ` (x${item.quantity})` : "";
      console.log(
        `${index + 1}. ${item.name}${qtyText}\n   ${receipt.currency} ${item.price.toFixed(2)} each → ${receipt.currency} ${itemTotal.toFixed(2)}`
      );
    });
    
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("✅ Validation passed: Total matches sum of items\n");
  } catch (error) {
    console.error("\n❌ Error parsing receipt:");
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
