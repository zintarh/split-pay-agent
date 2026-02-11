import { Telegraf, Context } from "telegraf";
import { message } from "telegraf/filters";
import { config } from "dotenv";
import { parseReceiptFromBase64 } from "./skills/split-pay/scripts/parser.js";
import { getAgentByUsername } from "./skills/split-pay/scripts/identity.js";
import { ReceiptItem } from "./lib/receipt-schema.js";

config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TELEGRAM_BOT_TOKEN) {
  console.error("❌ TELEGRAM_BOT_TOKEN is required in .env file");
  console.error("   Get your token from: https://t.me/BotFather");
  process.exit(1);
}

const bot = new Telegraf(TELEGRAM_BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply(
    `👋 Welcome to Split-Pay Agent!\n\n` +
    `I can help you split bills and expenses on Celo.\n\n` +
    `📋 Commands:\n` +
    `• Send me a receipt photo to parse it\n` +
    `• /lookup @username - Find a user's wallet address\n` +
    `• /help - Show this help message\n\n` +
    `Let's get started! Send me a receipt image.`
  );
});

bot.help((ctx) => {
  ctx.reply(
    `📖 Split-Pay Agent Help\n\n` +
    `📸 Send a receipt photo:\n` +
    `   I'll parse it and extract items/prices\n\n` +
    `🔍 /lookup @username:\n` +
    `   Find a user's Celo wallet address\n\n` +
    `💡 Example workflow:\n` +
    `   1. Send receipt photo\n` +
    `   2. I parse it and show items\n` +
    `   3. Use /lookup to find friends\n` +
    `   4. Split the bill (coming soon!)\n\n` +
    `Built on Celo Agentic Stack 🟢`
  );
});

bot.command("lookup", async (ctx) => {
  const args = ctx.message.text.split(" ").slice(1);
  const username = args[0];

  if (!username) {
    return ctx.reply(
      "❌ Please provide a username.\n\n" +
      "Usage: /lookup @username\n" +
      "Example: /lookup @bob"
    );
  }

  try {
    await ctx.reply(`🔍 Looking up ${username}...`);

    const walletAddress = await getAgentByUsername(username);

    await ctx.reply(
      `✅ Found!\n\n` +
      `👤 Username: ${username}\n` +
      `📍 Wallet: \`${walletAddress}\`\n\n` +
      `You can use this address for payments.`,
      { parse_mode: "Markdown" }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    if (errorMessage.includes("revert") || errorMessage.includes("execution reverted")) {
      await ctx.reply(
        `❌ Username ${username} not found on ERC-8004 registry.\n\n` +
        `This user may not be registered yet.`
      );
    } else {
      await ctx.reply(
        `❌ Error: ${errorMessage}\n\n` +
        `Please try again or check your network connection.`
      );
    }
  }
});

bot.on(message("photo"), async (ctx) => {
  try {
    const photo = ctx.message.photo;
    const largestPhoto = photo[photo.length - 1];

    await ctx.reply("📄 Processing receipt... This may take a moment.");

    const file = await ctx.telegram.getFile(largestPhoto.file_id);
    const fileUrl = `https://api.telegram.org/file/bot${TELEGRAM_BOT_TOKEN}/${file.file_path}`;

    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error("Failed to download image from Telegram");
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString("base64");

    const receipt = await parseReceiptFromBase64(base64Image, "jpeg");

    let message = `✅ Receipt parsed successfully!\n\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    
    if (receipt.merchant) {
      message += `🏪 ${receipt.merchant}\n`;
    }
    if (receipt.date) {
      message += `📅 ${receipt.date}\n`;
    }
    message += `\n💰 Currency: ${receipt.currency}\n\n`;

    if (receipt.subtotal) {
      message += `💵 Subtotal: ${receipt.currency} ${receipt.subtotal.toFixed(2)}\n`;
    }
    if (receipt.tax) {
      message += `📊 Tax: ${receipt.currency} ${receipt.tax.toFixed(2)}\n`;
    }
    if (receipt.tip) {
      message += `💸 Tip: ${receipt.currency} ${receipt.tip.toFixed(2)}\n`;
    }
    message += `💳 Total: ${receipt.currency} ${receipt.total.toFixed(2)}\n\n`;

    message += `📦 Items (${receipt.items.length}):\n`;
    message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
    
    receipt.items.forEach((item: ReceiptItem, index: number) => {
      const itemTotal = item.price * item.quantity;
      const qtyText = item.quantity > 1 ? ` (x${item.quantity})` : "";
      message += `${index + 1}. ${item.name}${qtyText}\n`;
      message += `   ${receipt.currency} ${item.price.toFixed(2)} → ${receipt.currency} ${itemTotal.toFixed(2)}\n\n`;
    });

    message += `\n💡 Next steps:\n`;
    message += `• Use /lookup @username to find friends\n`;
    message += `• Split the bill (feature coming soon!)`;

    await ctx.reply(message);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    await ctx.reply(
      `❌ Error parsing receipt:\n\n` +
      `${errorMessage}\n\n` +
      `Please make sure:\n` +
      `• The image is clear and readable\n` +
      `• OPENAI_API_KEY is set in .env\n` +
      `• Try sending the image again`
    );
  }
});

bot.on(message("document"), async (ctx) => {
  const doc = ctx.message.document;
  
  if (doc.mime_type?.startsWith("image/")) {
    try {
      await ctx.reply("📄 Processing receipt image...");

      const file = await ctx.telegram.getFile(doc.file_id);
      const fileUrl = `https://api.telegram.org/file/bot${TELEGRAM_BOT_TOKEN}/${file.file_path}`;

      const response = await fetch(fileUrl);
      if (!response.ok) {
        throw new Error("Failed to download image from Telegram");
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const base64Image = buffer.toString("base64");
      const imageFormat = doc.mime_type.includes("png") ? "png" : "jpeg";

      const receipt = await parseReceiptFromBase64(base64Image, imageFormat);

      let message = `✅ Receipt parsed successfully!\n\n`;
      message += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
      
      if (receipt.merchant) {
        message += `🏪 ${receipt.merchant}\n`;
      }
      message += `💰 Currency: ${receipt.currency}\n`;
      message += `💳 Total: ${receipt.currency} ${receipt.total.toFixed(2)}\n\n`;
      message += `📦 Items (${receipt.items.length}):\n`;
      
      receipt.items.forEach((item: ReceiptItem, index: number) => {
        const itemTotal = item.price * item.quantity;
        message += `${index + 1}. ${item.name} - ${receipt.currency} ${itemTotal.toFixed(2)}\n`;
      });

      await ctx.reply(message);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      await ctx.reply(`❌ Error: ${errorMessage}`);
    }
  } else {
    await ctx.reply("📄 Please send a receipt image (photo or image file).");
  }
});

bot.on("text", (ctx) => {
  ctx.reply(
    `👋 Hi! I'm the Split-Pay Agent.\n\n` +
    `Send me a receipt photo to get started, or use /help for commands.`
  );
});

bot.launch().then(() => {
  console.log("🤖 Split-Pay Telegram Bot is running!");
  console.log("📱 Connect to your bot on Telegram");
  console.log("🛑 Press Ctrl+C to stop");
});

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
