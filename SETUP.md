# 🤖 Kimawa Helper - Setup Guide

## Quick Start

### Step 1: Get Your Bot Token
1. Go to https://discord.com/developers/applications
2. Click "New Application" → Enter "Kimawa Helper" → Create
3. Go to "Bot" section → Click "Add Bot"
4. Click "Copy" under TOKEN
5. **KEEP THIS SECRET!** ⚠️

### Step 2: Configure Bot
1. Open `.env` file in this folder
2. Paste your token:
   ```
   DISCORD_TOKEN=paste_your_token_here
   CLIENT_ID=your_bot_client_id
   GUILD_ID=your_guild_id
   ```

**How to get CLIENT_ID:**
- It's shown on the bot's application page at the top

**How to get GUILD_ID:**
- Enable Developer Mode in Discord (User Settings → Advanced → Developer Mode)
- Right-click your server → Copy Server ID

### Step 3: Invite Bot to Server
1. Go to OAuth2 → URL Generator
2. Select scopes: `bot`, `applications.commands`
3. Select permissions:
   - Read Messages/View Channels
   - Send Messages
   - Manage Messages
   - Embed Links
   - Use Slash Commands
4. Copy the generated URL and open it to invite the bot

### Step 4: Deploy Slash Commands
```bash
node deploy.js
```

You should see:
```
✓ Refreshing 3 slash command(s)...
✅ Successfully registered 3 command(s) globally!
```

### Step 5: Start the Bot
```bash
npm start
```

You should see:
```
✅ KimawaHelper#1234 is online!
🤖 Bot is ready to serve 1 guild(s)
```

## 📋 Available Commands

### 1. `/say <message>` (Admin Only)
Send a custom message through the bot
```
/say Hello everyone! 👋
```

### 2. `/purge` (Admin Only)
Clear all messages in the current channel
- Deletes all messages
- Sends a confirmation embed
- Shows who executed the command

### 3. `/stock` (Admin Only)
View Nitro shop inventory
- Shows all products
- Click buttons to see details
- Live stock information

## 🛍️ Products

| Product | Price | Stock |
|---------|-------|-------|
| 1 Month Nitro Booster | €3.50 | 50 |
| 1 Year Nitro Booster | €27.00 | 30 |

## 📂 Project Structure

```
kimawa-helper/
├── commands/              # Slash command files
│   ├── say.js            # Send message command
│   ├── purge.js          # Purge messages command
│   └── stock.js          # Show stock command
├── events/               # Discord event handlers
│   ├── ready.js          # Bot startup
│   ├── interactionCreate.js # Command handler
│   └── buttonInteraction.js  # Button clicks
├── utils/                # Helper functions
│   ├── helpers.js        # Utility functions
│   └── productManager.js # Product management
├── data/                 # Data storage
│   ├── config.json       # Bot config
│   └── products.json     # Product inventory
├── index.js              # Main bot file
├── deploy.js             # Register commands
└── .env                  # Your credentials (KEEP SECRET!)
```

## 🔧 Edit Products

Edit `data/products.json` to modify:
- Product names
- Prices
- Stock quantities
- Descriptions

Example:
```json
{
  "id": "nitro_1month",
  "name": "1 Month Nitro Booster",
  "duration": "1 Month",
  "price": 3.5,
  "currency": "€",
  "stock": 50,
  "description": "Your description here"
}
```

## 🛡️ Permission System

Admin commands are protected by role-based system.

**Default Admin Roles:**
- "Admin"
- "Moderator"

Edit `data/config.json` to change admin roles:
```json
{
  "adminRoles": ["Admin", "Moderator", "YourRoleName"]
}
```

## ⚠️ Important Notes

- ✅ Never share your bot token
- ✅ Keep `.env` file private
- ✅ Admin roles must match exactly (case-sensitive)
- ✅ Bot needs permission to manage messages for `/purge`

## 📞 Troubleshooting

**Bot not showing commands?**
- Run `node deploy.js` again
- Restart the bot
- Restart Discord client

**"No permission" on commands?**
- Check user has one of the admin roles
- Admin roles are case-sensitive
- Server owner always has permission

**Bot goes offline?**
- Check token is correct in `.env`
- Check internet connection
- Check for errors in console

## 🎉 You're Ready!

Your Kimawa Helper bot is ready to manage your Nitro shop server!

Need help? Check the README.md or examine the command files.
