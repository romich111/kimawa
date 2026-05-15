const { Events } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  async execute(client) {
    console.log(`✅ ${client.user.tag} is online!`);
    console.log(`🤖 Bot is ready to serve ${client.guilds.cache.size} guild(s)`);
    
    // Set bot status
    client.user.setActivity('Nitro Shop | /help', { type: 'WATCHING' });
  }
};
