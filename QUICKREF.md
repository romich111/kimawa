# 🎮 KIMAWA HELPER - QUICK REFERENCE

## ⚡ Quick Start (2 minutes)

```bash
# 1. Edit .env with your bot token
# 2. Deploy commands
node deploy.js

# 3. Start bot
npm start
```

---

## 📋 All Commands

### 🎤 /say
**Admin Only** - Send custom message through bot
```
/say Welcome to the Nitro Shop!
/say Check /stock for available products
```

### 🧹 /purge
**Admin Only** - Delete ALL messages in channel + confirm
```
/purge
```
Result:
- Deletes all messages
- Sends embed: "Channel Purged"
- Shows who executed + timestamp

### 📦 /stock
**Admin Only** - Show products with interactive buttons
```
/stock
```
Shows:
- 1 Month Nitro Booster (€3.50)
- 1 Year Nitro Booster (€27.00)
- Click buttons for details

### 📖 /help
**Everyone** - Show all commands
```
/help
```

---

## 🛍️ PRODUCTS AT A GLANCE

| Product | Price | Stock |
|---------|-------|-------|
| 1 Month Booster | €3.50 | 50 |
| 1 Year Booster | €27.00 | 30 |

---

## 🔧 CUSTOMIZE

### Edit Admin Roles
File: `data/config.json`
```json
{
  "adminRoles": ["Admin", "Moderator", "Your Role"]
}
```

### Edit Products
File: `data/products.json`
- Change name, price, stock
- Add new products following same format

### Edit Embed Colors
File: `utils/helpers.js` and each `commands/*.js`
```javascript
color: 0x5865F2  // Change this number
```

---

## 🐛 COMMON ISSUES

**Q: Bot not showing commands?**
- A: Run `node deploy.js` again

**Q: "No permission" error?**
- A: Check user has correct admin role (case-sensitive)

**Q: Bot goes offline?**
- A: Check token in .env is correct

---

## 📞 PERMISSIONS

### Admin Commands
- `/say` - Admins only
- `/purge` - Admins only
- `/stock` - Admins only

### Default Admin Roles
- "Admin"
- "Moderator"

### Public Commands
- `/help` - Everyone

---

## 🎯 WORKFLOW

```
1. Admin runs /say
   → Bot sends message
   → Admin gets confirmation

2. Admin runs /purge
   → All messages deleted
   → Confirmation embed sent
   → Shows who ran command

3. Admin runs /stock
   → Shows product buttons
   → User clicks product
   → See details + price + stock

4. Anyone runs /help
   → See all commands
   → See permissions
```

---

## 📁 KEY FILES

| File | Purpose |
|------|---------|
| `.env` | Your bot token (KEEP SECRET) |
| `index.js` | Start here to run bot |
| `deploy.js` | Run to register commands |
| `commands/` | All slash commands |
| `data/products.json` | Product inventory |
| `data/config.json` | Bot configuration |

---

## 💡 TIPS

✅ Always run `node deploy.js` after adding commands
✅ Keep `.env` in `.gitignore` 
✅ Use emoji in messages for visual appeal
✅ Admin roles are case-sensitive
✅ Never share your bot token

---

## 🚀 START BOT

```bash
npm start
```

You should see:
```
✅ KimawaHelper#1234 is online!
🤖 Bot is ready to serve 1 guild(s)
```

---

**That's it! Your bot is ready to use! 🎉**
