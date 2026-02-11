# Telegram Bot Setup Guide

## Step 1: Create Your Telegram Bot

1. **Open Telegram** and search for `@BotFather`
2. **Start a chat** with BotFather
3. **Send the command**: `/newbot`
4. **Follow the prompts**:
   - Choose a name for your bot (e.g., "Split Pay Agent")
   - Choose a username (must end in `bot`, e.g., `split_pay_bot`)
5. **Copy the token** BotFather gives you (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

## Step 2: Add Token to .env

1. Open your `.env` file
2. Add your token:
   ```bash
   TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
   ```

## Step 3: Start the Bot

```bash
npm run dev
```

You should see:
```
🤖 Split-Pay Telegram Bot is running!
📱 Connect to your bot on Telegram
🛑 Press Ctrl+C to stop
```

## Step 4: Test on Telegram

1. **Find your bot** on Telegram (search for the username you created)
2. **Start a chat** with your bot
3. **Send `/start`** to begin
4. **Send a receipt photo** to test parsing
5. **Try `/lookup @username`** to test identity lookup

## Bot Commands

- `/start` - Welcome message and instructions
- `/help` - Show help and available commands
- `/lookup @username` - Find a user's Celo wallet address
- **Send receipt photo** - Parse receipt and extract items/prices

## Features Available

✅ **Receipt Parsing**
- Send a receipt image (photo or file)
- Bot parses it using GPT-4o Vision
- Shows structured receipt data

✅ **Identity Lookup**
- Use `/lookup @username` command
- Finds wallet address on ERC-8004 registry

🚧 **Coming Soon**
- Bill splitting
- Payment requests via x402

## Troubleshooting

### Bot doesn't respond
- Check `TELEGRAM_BOT_TOKEN` is correct in `.env`
- Make sure bot is running (`npm run dev`)
- Verify token hasn't been revoked (check with BotFather)

### Receipt parsing fails
- Check `OPENAI_API_KEY` is set in `.env`
- Verify image is clear and readable
- Check OpenAI API quota/credits

### Identity lookup fails
- Username may not be registered (expected for new users)
- Check `RPC_URL` is correct
- Verify network (mainnet vs testnet) matches `CELO_NETWORK`

## Security Notes

- ⚠️ Never share your `TELEGRAM_BOT_TOKEN` publicly
- ⚠️ Never commit `.env` to git (already in `.gitignore`)
- ⚠️ Keep your `AGENT_PRIVATE_KEY` secure

## Next Steps

Once your bot is working:
1. Test receipt parsing with real receipts
2. Test identity lookup with registered usernames
3. Proceed to implement payment features (Milestone 2)
