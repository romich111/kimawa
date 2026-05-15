const { SlashCommandBuilder } = require('discord.js');
const { hasAdminPermission } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('say')
    .setDescription('Send a message through the bot')
    .addStringOption(option =>
      option
        .setName('message')
        .setDescription('The message to send')
        .setRequired(true)
    )
    .setDefaultMemberPermissions(0),

  async execute(interaction) {
    // Check permissions
    if (!hasAdminPermission(interaction.member)) {
      return interaction.reply({
        content: '❌ You do not have permission to use this command!',
        ephemeral: true
      });
    }

    const message = interaction.options.getString('message');

    try {
      await interaction.channel.send(message);
      await interaction.reply({
        content: '✅ Message sent successfully!',
        ephemeral: true
      });
    } catch (error) {
      console.error('Say command error:', error);
      await interaction.reply({
        content: '❌ An error occurred while sending the message!',
        ephemeral: true
      });
    }
  }
};
