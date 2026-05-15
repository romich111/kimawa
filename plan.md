# Kimawa Helper Discord Bot - Implementation Plan

## Overview
Build a production-ready Discord bot for a Nitro shop server with admin commands, message system, purge functionality, and product inventory management.

## Architecture
- **Framework**: discord.js (latest v14)
- **Command System**: Slash commands with discord.js SlashCommandBuilder
- **UI Components**: Discord embeds and interactive buttons
- **Data Storage**: JSON files for configuration and product inventory
- **Structure**: Commands in separate files, event handlers, utility functions

## Features to Implement

### 1. Core Setup
- [ ] Initialize Node.js project with discord.js
- [ ] Create bot token configuration (.env)
- [ ] Setup event handlers (ready, interactionCreate)
- [ ] Create command loader system

### 2. Admin Commands
- [ ] `/say <message>` - Send custom messages
- [ ] `/purge` - Clear all messages in channel + send embed
- [ ] `/stock` - Display products with button interface

### 3. Nitro Shop System
- [ ] Create product database (1 month @ €3.5, 1 year @ €27)
- [ ] Stock management system
- [ ] Product info embeds with live stock display
- [ ] Button-based product selection

### 4. Message Components
- [ ] Advanced embeds with latest design patterns
- [ ] Interactive buttons for product selection
- [ ] Purge confirmation/result embeds

### 5. Database & Config
- [ ] config.json - Bot settings
- [ ] products.json - Product inventory
- [ ] Utility functions for data management

## Tech Stack
- discord.js v14 (latest)
- Node.js 18+
- dotenv for environment variables
