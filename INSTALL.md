# 🚀 INSTALLATION & DEPLOYMENT GUIDE

## Prerequisites
- Node.js 16+ (download from nodejs.org)
- Discord bot account (create at discord.com/developers)
- Access to your Discord server

---

## STEP 1: Create Discord Bot Application

### 1.1 Create Application
1. Go to https://discord.com/developers/applications
2. Click "New Application"
3. Enter name: "Kimawa Helper"
4. Accept terms and create

### 1.2 Create Bot User
1. Go to "Bot" section in left menu
2. Click "Add Bot"
3. Under TOKEN, click "Copy"
4. **SAVE THIS TOKEN - You'll need it!** ⚠️

### 1.3 Configure Bot Settings
1. Turn on these **Privileged Gateway Intents**:
   - ✅ Message Content Intent
   - ✅ Server Members Intent (optional but recommended)

2. Go to OAuth2 → General
3. Copy **CLIENT ID** - You'll need this too

---

## STEP 2: Invite Bot to Server

### 2.1 Generate OAuth2 URL
1. Go to OAuth2 → URL Generator
2. Select **Scopes**:
   - ✅ bot
   - ✅ applications.commands

3. Select **Permissions**:
   - ✅ Read Messages/View Channels
   - ✅ Send Messages
   - ✅ Manage Messages
   - ✅ Embed Links
   - ✅ Use Slash Commands

4. Copy the generated URL

### 2.2 Invite Bot
1. Open the URL in browser
2. Select your server
3. Click "Authorize"
4. Complete CAPTCHA if prompted

---

## STEP 3: Configure Bot Locally

### 3.1 Update .env File
Edit `d:\Kimawa Helper\.env`:

```env
DISCORD_TOKEN=paste_your_token_here
CLIENT_ID=paste_your_client_id_here
GUILD_ID=paste_your_server_id_here
```

### 3.2 Get GUILD_ID
1. Enable Developer Mode in Discord:
   - User Settings → Advanced → Developer Mode (toggle on)
2. Right-click your server name
3. Select "Copy Server ID"
4. Paste into GUILD_ID in .env

---

## STEP 4: Deploy Slash Commands

Open PowerShell/Command Prompt in `d:\Kimawa Helper\` folder:

```bash
node deploy.js
```

**Expected Output:**
```
✓ Registered command: help
✓ Registered command: purge
✓ Registered command: say
✓ Registered command: stock
✓ Refreshing 4 slash command(s)...
✅ Successfully registered 4 command(s) globally!
```

---

## STEP 5: Start the Bot

```bash
npm start
```

**Expected Output:**
```
✅ KimawaHelper#1234 is online!
🤖 Bot is ready to serve 1 guild(s)
```

---

## STEP 6: Test Commands

### Test in Discord
1. Go to your server
2. Type `/` - You should see command suggestions
3. Try each command:
   - `/help` - See all commands
   - `/say Hello` - Send a message (admin only)
   - `/purge` - Clear messages (admin only)
   - `/stock` - Show products (admin only)

---

## ✅ VERIFICATION CHECKLIST

- [ ] Bot token added to .env
- [ ] Client ID added to .env
- [ ] Guild ID added to .env
- [ ] Bot invited to server
- [ ] Commands deployed (`node deploy.js`)
- [ ] Bot online (`npm start`)
- [ ] Slash commands visible in Discord
- [ ] All 4 commands working

---

## 🚨 TROUBLESHOOTING

### Bot not showing commands

**Solution:**
1. Stop bot (Ctrl+C)
2. Run `node deploy.js` again
3. Restart bot: `npm start`
4. Restart Discord client (fully close and reopen)

### "Invalid token" error

**Solution:**
- Check token in .env is exactly correct (copy from Discord again)
- No extra spaces or quotes

### Commands say "no permission"

**Solution:**
- User must have "Admin" or "Moderator" role
- Role name is case-sensitive
- Server owner always has permission

### Bot goes offline immediately

**Solution:**
1. Check token is correct
2. Check GUILD_ID is correct
3. Check internet connection
4. Look at error message in console

### Commands not deploying

**Solution:**
1. Verify CLIENT_ID is correct
2. Verify DISCORD_TOKEN is correct
3. Try `node deploy.js` again
4. Check console for errors

---

## 🛠️ KEEP BOT RUNNING

### Option 1: Terminal Window
Keep terminal open while bot is running
```bash
npm start
```

### Option 2: Background Process
Use PM2 to keep bot running (optional):
```bash
npm install -g pm2
pm2 start index.js --name "kimawa-helper"
pm2 logs kimawa-helper
```

### Option 3: Windows Scheduler
Set up Windows Task Scheduler to auto-start bot on boot

---

## 📝 ENVIRONMENT VARIABLES

File: `.env`

```env
# Your Discord Bot Token (KEEP SECRET!)
DISCORD_TOKEN=MzI4MjUyNDEyMzI4ODI1ODU2.XXXX...

# Your Bot's Application ID
CLIENT_ID=328252412328825856

# Your Server ID
GUILD_ID=123456789012345678
```

⚠️ **NEVER share these values!**
⚠️ **Never commit .env to git!**

---

## 🔄 UPDATE COMMANDS

After editing command files:

1. Stop bot (Ctrl+C)
2. Deploy commands: `node deploy.js`
3. Restart bot: `npm start`

---

## 📊 BOT STATISTICS

- **Commands:** 4
- **Events:** 3
- **Database:** JSON files
- **Dependencies:** discord.js v14, dotenv
- **Version:** 1.0.0

---

## 🎓 NEXT STEPS

1. Customize products in `data/products.json`
2. Add admin roles in `data/config.json`
3. Edit commands as needed
4. Monitor bot logs for errors

---

## 📞 NEED HELP?

1. Check the console output for error messages
2. Verify all credentials in .env
3. Review troubleshooting section above
4. Check that bot has required permissions

---

## ✨ YOU'RE READY!

Your Kimawa Helper bot is now live! 🎉

**Main Commands:**
- `/help` - Show all commands
- `/say` - Send messages (admin)
- `/purge` - Clear channel (admin)
- `/stock` - Show products (admin)

**Happy hosting!** 🚀
