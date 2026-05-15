# ⚙️ CONFIGURATION REFERENCE

## 🔧 Configuration Files

### 1. `.env` - Environment Variables
**Location:** `d:\Kimawa Helper\.env`

```env
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
GUILD_ID=your_guild_id_here
```

**How to get these values:**
- **DISCORD_TOKEN**: Discord Developer Portal → Bot → Copy Token
- **CLIENT_ID**: Discord Developer Portal → OAuth2 → Client ID
- **GUILD_ID**: Enable Developer Mode → Right-click server → Copy Server ID

---

### 2. `data/config.json` - Bot Configuration
**Location:** `d:\Kimawa Helper\data\config.json`

```json
{
  "botName": "Kimawa Helper",
  "adminRoles": ["Admin", "Moderator"],
  "defaultPrefix": "/"
}
```

**Options:**
- `botName` - Display name of your bot
- `adminRoles` - Array of role names that can use admin commands (case-sensitive!)
- `defaultPrefix` - Prefix for commands (keep as "/" for slash commands)

**Example - Add more admin roles:**
```json
{
  "botName": "Kimawa Helper",
  "adminRoles": ["Admin", "Moderator", "Staff", "Manager", "Owner"],
  "defaultPrefix": "/"
}
```

---

### 3. `data/products.json` - Product Inventory
**Location:** `d:\Kimawa Helper\data\products.json`

```json
{
  "products": [
    {
      "id": "nitro_1month",
      "name": "1 Month Nitro Booster",
      "duration": "1 Month",
      "price": 3.5,
      "currency": "€",
      "stock": 50,
      "description": "Discord Nitro Booster for 1 month - Boost your server with premium features!"
    },
    {
      "id": "nitro_1year",
      "name": "1 Year Nitro Booster",
      "duration": "1 Year",
      "price": 27,
      "currency": "€",
      "stock": 30,
      "description": "Discord Nitro Booster for 1 year - Long-term premium server boosting!"
    }
  ]
}
```

**Product Fields:**
- `id` - Unique identifier (used internally)
- `name` - Display name
- `duration` - How long (e.g., "1 Month", "3 Months")
- `price` - Price number (without currency symbol)
- `currency` - Currency symbol (€, $, £, etc.)
- `stock` - Available quantity
- `description` - Product description

**Example - Add a new product:**
```json
{
  "products": [
    {
      "id": "nitro_3month",
      "name": "3 Month Nitro Booster",
      "duration": "3 Months",
      "price": 8,
      "currency": "€",
      "stock": 40,
      "description": "Discord Nitro Booster for 3 months - Great value!"
    }
  ]
}
```

**Example - Change price:**
```json
{
  "id": "nitro_1month",
  "name": "1 Month Nitro Booster",
  "duration": "1 Month",
  "price": 4,              // Changed from 3.5 to 4
  "currency": "€",
  "stock": 50,
  "description": "..."
}
```

---

## 🎨 Customization Guide

### Change Bot Status
**File:** `events/ready.js`

```javascript
client.user.setActivity('Nitro Shop | /help', { type: 'WATCHING' });
```

**Change to:**
```javascript
client.user.setActivity('Your Custom Status', { type: 'PLAYING' });
```

**Status Types:**
- `'PLAYING'` - Playing [status]
- `'WATCHING'` - Watching [status]
- `'LISTENING'` - Listening to [status]
- `'STREAMING'` - Streaming [status]

---

### Change Embed Colors
**File:** `utils/helpers.js` and `commands/*.js`

Find lines with: `color: 0x5865F2`

Change to any hex color:
```javascript
color: 0x5865F2    // Discord Blue
color: 0x00FF00    // Green
color: 0xFF0000    // Red
color: 0xFFFF00    // Yellow
color: 0xFF69B4    // Pink
color: 0x00FFFF    // Cyan
```

**Hex Color Picker:** https://www.google.com/search?q=hex+color+picker

---

### Customize Command Descriptions
**File:** `commands/say.js`, `commands/purge.js`, etc.

```javascript
.setDescription('Your new description here')
```

---

### Change Product Button Labels
**File:** `commands/stock.js`

```javascript
.setLabel(product.name)  // Current: Uses product name
```

---

## 🔐 Permissions & Admin Roles

### Default Setup
Only users with these roles can use admin commands:
- "Admin"
- "Moderator"

### Add New Admin Role
Edit `data/config.json`:

```json
{
  "adminRoles": ["Admin", "Moderator", "Staff", "Manager"]
}
```

### Give Bot Proper Permissions
Bot needs these permissions in your server:
- ✅ Read Messages/View Channels
- ✅ Send Messages
- ✅ Manage Messages (for /purge)
- ✅ Embed Links
- ✅ Use Slash Commands

**How to give permissions:**
1. Server Settings → Roles → Find "Kimawa Helper" role
2. Edit role
3. Permissions tab
4. Enable required permissions

---

## 🔄 Database Operations

### View Product Inventory
`data/products.json` - Human readable JSON format

### Update Stock Manually
Edit `data/products.json` and change the `stock` number

### Update Stock Programmatically
```javascript
const { updateStock } = require('./utils/productManager');
updateStock('nitro_1month', 5);  // Reduce by 5 units
```

---

## 🎯 Command Customization

### /say Command
**File:** `commands/say.js`

Change the error message:
```javascript
content: '❌ You do not have permission to use this command!'
```

### /purge Command
**File:** `commands/purge.js`

Customize the embed:
```javascript
const purgeEmbed = createPurgeEmbed(deletedCount, interaction.user);
```

### /stock Command
**File:** `commands/stock.js`

Change title:
```javascript
.setTitle('📦 Your Custom Title')
```

### /help Command
**File:** `commands/help.js`

Add or remove commands from help list

---

## 🚀 Performance Tuning

### Bot Intents
**File:** `index.js`

Current intents:
```javascript
intents: [
  GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.MessageContent,
  GatewayIntentBits.DirectMessages
]
```

These are optimized for minimal resource usage while supporting all commands.

---

## 📝 Logging & Debugging

### Enable Debug Logging
Add to `index.js` after client creation:

```javascript
client.on('debug', msg => console.log(`[DEBUG] ${msg}`));
client.on('warn', msg => console.warn(`[WARN] ${msg}`));
```

### Check Command Execution
Logs are printed to console automatically

---

## 🔧 Advanced Configuration

### Change Command Names
**WARNING:** You'll need to re-deploy commands!

Edit command files:
```javascript
.setName('newsay')  // Change from 'say' to 'newsay'
```

Then run: `node deploy.js`

### Change Button Behavior
**File:** `events/buttonInteraction.js`

Currently shows product details on button click.
Customize the response as needed.

---

## 🛠️ Troubleshooting Configurations

### Commands not working after config change
1. Stop bot (Ctrl+C)
2. Run `node deploy.js`
3. Start bot again `npm start`

### Admin commands not accessible
- Check role names in config.json match exactly (case-sensitive)
- User must have one of the configured roles

### Products not showing
- Verify JSON syntax is valid
- Check stock is a number (not quoted)
- Ensure product has required fields

### Embed colors not changing
- Use valid hex color codes
- Format: `0xHHHHHH`

---

## 📊 Configuration Checklist

- [ ] .env has correct token
- [ ] .env has correct client ID
- [ ] .env has correct guild ID
- [ ] Admin roles configured correctly
- [ ] Products configured with prices
- [ ] Bot has proper permissions
- [ ] Commands deployed
- [ ] Bot is online

---

## ✅ DEFAULT CONFIGURATION

All files are pre-configured with sensible defaults:
- ✅ Admin roles: Admin, Moderator
- ✅ Products: 1 Month (€3.50), 1 Year (€27)
- ✅ Embed color: Discord Blue (0x5865F2)
- ✅ Bot status: Nitro Shop | /help
- ✅ Permissions: Properly set

**No configuration needed to start!** Just add your token and go!

---

## 🎉 Configuration Complete!

Your bot is ready to use with default or custom configuration.

**Need help?** Check INSTALL.md or SETUP.md
