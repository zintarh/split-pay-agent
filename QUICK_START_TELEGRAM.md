# Quick Start - Telegram Bot Testing

## 🚀 Get Your Bot Running in 5 Minutes

### 1. Get Telegram Bot Token (2 minutes)

1. Open Telegram → Search `@BotFather`
2. Send `/newbot`
3. Choose a name: `Split Pay Agent`
4. Choose username: `your_split_pay_bot` (must end with `bot`)
5. **Copy the token** (looks like: `123456789:ABCdef...`)

### 2. Configure Environment (1 minute)

```bash
# Copy env template
cp env.example .env

# Edit .env and add:
TELEGRAM_BOT_TOKEN=your_token_from_botfather
OPENAI_API_KEY=your_openai_key  # Required for receipt parsing
```

### 3. Generate Wallet (30 seconds)

```bash
npm run create-wallet
```

This automatically adds `AGENT_PRIVATE_KEY` to your `.env`.

### 4. Start the Bot (30 seconds)

```bash
npm run dev
```

You should see:
```
🤖 Split-Pay Telegram Bot is running!
📱 Connect to your bot on Telegram
```

### 5. Test on Telegram (1 minute)

1. **Find your bot** on Telegram (search for the username you created)
2. **Start chat** → Send `/start`
3. **Send a receipt photo** → Bot parses it!
4. **Try `/lookup @testuser`** → Tests identity lookup

## ✅ What Works Now

- ✅ **Receipt Parsing** - Send receipt photos, get parsed data
- ✅ **Identity Lookup** - `/lookup @username` finds wallet addresses
- ✅ **Error Handling** - Clear error messages for users

## 🎯 Test Checklist

- [ ] Bot responds to `/start`
- [ ] Bot parses receipt photos
- [ ] Bot shows receipt items and totals
- [ ] `/lookup` command works (may show "not found" for unregistered users)
- [ ] Error messages are user-friendly

## 🐛 Troubleshooting

**Bot doesn't respond?**
- Check `TELEGRAM_BOT_TOKEN` in `.env`
- Verify bot is running (`npm run dev`)
- Check token is correct (get new one from BotFather if needed)

**Receipt parsing fails?**
- Check `OPENAI_API_KEY` is set
- Verify image is clear
- Check OpenAI account has credits

**Identity lookup fails?**
- Normal if username not registered
- Check `RPC_URL` is accessible
- Verify network settings

## 📱 Next Steps

Once basic features work:
1. Test with real receipts
2. Test identity lookup with registered users
3. Proceed to payment features (Milestone 2)

---

**Ready to test?** Run `npm run dev` and find your bot on Telegram! 🚀
