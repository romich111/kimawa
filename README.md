# Kimawa Helper - Discord Bot

A powerful Discord bot for managing Nitro shop, admin commands, and message system.

## Features

- **Admin Commands**
  - `/say <message>` - Send custom messages
  - `/purge` - Clear all messages in channel + send confirmation embed
  - `/stock` - View available products with interactive buttons

- **Nitro Shop System**
  - Interactive product buttons
  - Live stock management
  - Advanced embeds with product details

- **Permission System**
  - Admin-only commands
  - Role-based access control

## Setup

### 1. Create Discord Bot
- Go to [Discord Developer Portal](https://discord.com/developers/applications)
- Create new application → Create bot
- Copy bot token

### 2. Add Bot to Server
- Get bot invite link from OAuth2 → URL Generator
- Required permissions: `Send Messages`, `Manage Messages`, `Embed Links`, `Use Slash Commands`

### 3. Configure Bot

```bash
# Install dependencies
npm install

# Edit .env with your credentials
DISCORD_TOKEN=your_bot_token
CLIENT_ID=your_bot_client_id
GUILD_ID=your_guild_id
```

### 4. Deploy Commands

```bash
node deploy.js
```

### 5. Start Bot

```bash
node index.js
```

## Commands

| Command | Description | Permission |
|---------|-------------|-----------|
| `/say <message>` | Send message through bot | Admin Only |
| `/purge` | Clear all messages + send embed | Admin Only |
| `/stock` | View Nitro products | Admin Only |

## Product Information

**1 Month Nitro Booster**
- Price: €3.50
- Current Stock: 50

**1 Year Nitro Booster**
- Price: €27.00
- Current Stock: 30

## File Structure

```
├── commands/           # Slash commands
│   ├── say.js
│   ├── purge.js
│   └── stock.js
├── events/             # Discord events
│   ├── ready.js
│   ├── interactionCreate.js
│   └── buttonInteraction.js
├── utils/              # Helper functions
│   ├── helpers.js
│   └── productManager.js
├── data/               # Data files
│   ├── config.json
│   └── products.json
├── index.js            # Main bot file
├── deploy.js           # Command registration
├── .env                # Environment variables
└── package.json        # Dependencies
```

## Support

For issues or questions, contact the bot developer.
