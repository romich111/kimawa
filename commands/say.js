const { SlashCommandBuilder } = require('discord.js');
const { hasAdminPermission } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Send a message through the bot')
    .addStringOption(option =>
      option
        .setName('message')
        .setDescription('The message to send (use \\n for line breaks)')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(0),

  async execute(interaction) {
    if (!hasAdminPermission(interaction.member)) {
      return interaction.reply({
        content: 'No permission.',
        ephemeral: true
      });
    }

    let message = interaction.options.getString('message');
    
    // Convert \n to actual line breaks
    message = message.replace(/\\n/g, '\n');

    try {
      await interaction.channel.send(message);
      await interaction.reply({
        content: 'Sent.',
        ephemeral: true
      });
    } catch (error) {
      console.error('Say error:', error);
      await interaction.reply({
        content: 'Error sending.',
        ephemeral: true
      });
    }
  }
};
