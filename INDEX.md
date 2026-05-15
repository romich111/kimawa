# 📚 Kimawa Helper - Documentation Index

## 🚀 START HERE

**New to the bot?** Start with these files in order:

1. **[QUICKREF.md](QUICKREF.md)** ⚡ - 5 minute overview
2. **[SETUP.md](SETUP.md)** 🎯 - Detailed setup guide
3. **[INSTALL.md](INSTALL.md)** 🔧 - Installation & deployment
4. **[CONFIG.md](CONFIG.md)** ⚙️ - Configuration options

---

## 📋 Documentation Overview

### Quick References
| File | Purpose | Time |
|------|---------|------|
| [QUICKREF.md](QUICKREF.md) | Command reference & tips | 5 min |
| [README.md](README.md) | Full technical docs | 10 min |
| [SUMMARY.md](SUMMARY.md) | Detailed feature list | 15 min |

### Setup & Installation
| File | Purpose | Time |
|------|---------|------|
| [SETUP.md](SETUP.md) | Step-by-step setup | 15 min |
| [INSTALL.md](INSTALL.md) | Complete deployment guide | 20 min |
| [CONFIG.md](CONFIG.md) | Configuration reference | 10 min |

### Code Structure
| File | Purpose |
|------|---------|
| [index.js](index.js) | Main bot file |
| [deploy.js](deploy.js) | Command registration |
| [commands/](commands/) | All slash commands |
| [events/](events/) | Discord event handlers |
| [utils/](utils/) | Helper functions |
| [data/](data/) | Configuration & products |

---

## 🎯 What To Do First

### 1️⃣ UNDERSTAND THE BOT
→ Read [QUICKREF.md](QUICKREF.md) (5 minutes)

### 2️⃣ SETUP YOUR BOT
→ Follow [SETUP.md](SETUP.md) (15 minutes)

### 3️⃣ INSTALL & DEPLOY
→ Follow [INSTALL.md](INSTALL.md) (20 minutes)

### 4️⃣ CUSTOMIZE (Optional)
→ Check [CONFIG.md](CONFIG.md) (10 minutes)

### 5️⃣ RUN THE BOT
```bash
npm start
```

---

## 🤖 Bot Features

✨ **Advanced Embeds** - Latest discord.js v14 components
🔘 **Interactive Buttons** - Click to see product details
📦 **Nitro Shop** - Sell nitro boosters with stock management
💬 **Admin Messages** - Send custom messages via `/say`
🧹 **Purge System** - Clear messages with confirmation
📖 **Help Command** - Self-documenting interface
🔐 **Permission System** - Admin-only protected commands

---

## 📖 All Commands

### Public Commands
```
/help          Show all commands
```

### Admin Commands
```
/say <message> Send custom message
/purge         Clear all messages
/stock         Show products
```

---

## 🛍️ Products

| Product | Price | Stock |
|---------|-------|-------|
| 1 Month Nitro | €3.50 | 50 |
| 1 Year Nitro | €27.00 | 30 |

Edit in: `data/products.json`

---

## 📁 File Guide

### Core Files
- **index.js** - Main bot, loads all commands & events
- **deploy.js** - Registers slash commands globally
- **package.json** - Dependencies & scripts
- **.env** - Your bot token (KEEP SECRET!)

### Commands
- **commands/say.js** - Send messages (admin)
- **commands/purge.js** - Clear messages (admin)
- **commands/stock.js** - Show products (admin)
- **commands/help.js** - Show help (public)

### Events
- **events/ready.js** - Bot startup handler
- **events/interactionCreate.js** - Command router
- **events/buttonInteraction.js** - Button click handler

### Utilities
- **utils/helpers.js** - Permission checks, embed creation
- **utils/productManager.js** - Product data management

### Data
- **data/config.json** - Admin roles configuration
- **data/products.json** - Product inventory

### Documentation
- **README.md** - Full technical documentation
- **SETUP.md** - Setup instructions
- **INSTALL.md** - Installation guide
- **CONFIG.md** - Configuration reference
- **SUMMARY.md** - Detailed feature summary
- **QUICKREF.md** - Quick reference
- **plan.md** - Implementation plan

---

## 🔑 Key Concepts

### Slash Commands
Modern Discord commands starting with `/`
- `/help` - Everyone can use
- `/say`, `/purge`, `/stock` - Admin only

### Embeds
Rich message formatting with:
- Colors
- Fields
- Footer & timestamp
- Images

### Interactive Buttons
Users click buttons to:
- See product details
- Perform actions
- Get information

### Admin Roles
Users with these roles can use admin commands:
- Admin
- Moderator
- (Add more in config.json)

---

## ⚙️ Installation Checklist

- [ ] Read QUICKREF.md
- [ ] Follow SETUP.md
- [ ] Get bot token
- [ ] Configure .env
- [ ] Deploy commands: `node deploy.js`
- [ ] Start bot: `npm start`
- [ ] Test `/help` command
- [ ] Test other commands

---

## 🔧 Customization Checklist

- [ ] Change bot token & IDs in .env
- [ ] Add admin roles to config.json
- [ ] Adjust product prices in products.json
- [ ] Change embed colors (optional)
- [ ] Update bot status (optional)
- [ ] Add custom command descriptions (optional)

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Bot not online | Check token in .env |
| Commands not showing | Run `node deploy.js` |
| "No permission" error | Check admin role assignment |
| Bot crashes | Check error in console |

See **INSTALL.md** → Troubleshooting for more help.

---

## 🚀 Next Steps

1. **Quick Start**: Read QUICKREF.md
2. **Setup**: Follow SETUP.md
3. **Install**: Follow INSTALL.md
4. **Run**: `npm start`
5. **Test**: Use `/help` command
6. **Customize**: Edit config files as needed

---

## 📞 Quick Commands

```bash
# Deploy commands
node deploy.js

# Start bot
npm start

# Alternative start
npm run start

# Dev mode
npm run dev
```

---

## 📊 Project Statistics

- **Total Files**: 23
- **Commands**: 4
- **Event Handlers**: 3
- **Utility Modules**: 2
- **Lines of Code**: ~2,500
- **Documentation**: 6 guides
- **Dependencies**: discord.js v14, dotenv

---

## ✅ Ready?

Everything is set up and ready to go!

**Next:** Follow [SETUP.md](SETUP.md) to get your bot running in 20 minutes.

---

## 📧 File Reference Quick Links

### To Deploy Commands
→ Follow [INSTALL.md](INSTALL.md) → Step 4

### To Change Admin Roles
→ Edit [data/config.json](data/config.json)

### To Edit Products
→ Edit [data/products.json](data/products.json)

### To Understand Commands
→ Read [commands/](commands/) files

### To Troubleshoot
→ See [INSTALL.md](INSTALL.md) → Troubleshooting

---

**Last Updated**: May 15, 2026
**Bot Version**: 1.0.0
**Status**: ✅ Ready to Deploy

🎉 **Your Kimawa Helper bot is complete!**
