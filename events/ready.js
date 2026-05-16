const { Events } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(client) {
    console.log(`Bot online: ${client.user.tag}`);
    console.log(`Connected to: ${client.guilds.cache.size} guild(s)`);
    
    client.user.setActivity('Shop Server', { type: 'WATCHING' });
  }
};
