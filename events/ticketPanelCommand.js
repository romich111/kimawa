const { Events, PermissionFlagsBits } = require('discord.js');
const { hasAdminPermission } = require('../utils/helpers');
const { createTicketPanel } = require('../utils/ticketBuilder');

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;
    if (!message.content.startsWith('!')) return;

    const args = message.content.slice(1).split(/\s+/);
    const command = args[0].toLowerCase();

    if (command === 'send' && args[1] === 'ticket' && args[2] === 'panel') {
      if (!hasAdminPermission(message.member)) {
        return message.reply('No permission.');
      }

      try {
        const { embed, buttons } = createTicketPanel();
        await message.channel.send({ embeds: [embed], components: [buttons] });
        await message.react('✓');
      } catch (error) {
        console.error('Error sending ticket panel:', error);
        message.reply('Error sending panel.');
      }
    }
  }
};
