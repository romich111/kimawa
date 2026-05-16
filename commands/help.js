const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show available commands'),

  async execute(interaction) {
    const helpEmbed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('Commands')
      .setDescription('Available commands for this server')
      .addFields(
        {
          name: '/say <message>',
          value: 'Send a message through the bot\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/purge',
          value: 'Clear all messages in the current channel\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/stock',
          value: 'View available Nitro products\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/wordcensor add <word>',
          value: 'Add a word to censor (max 15)\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/wordcensor remove <word>',
          value: 'Remove a censored word\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/wordcensor list',
          value: 'Show all censored words\nPermission: Admin Only',
          inline: false
        },
        {
          name: '/help',
          value: 'Show this help message\nPermission: Everyone',
          inline: false
        }
      )
      .setFooter({ text: 'Kimawa Helper v1.0.0' })
      .setTimestamp();

    await interaction.reply({
      embeds: [helpEmbed]
    });
  }
};
