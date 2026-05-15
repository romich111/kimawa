const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show available commands'),

  async execute(interaction) {
    const helpEmbed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('📖 Kimawa Helper - Commands')
      .setDescription('Here are all available commands')
      .addFields(
        {
          name: '🎤 /say <message>',
          value: 'Send a custom message through the bot\n**Permission:** Admin Only',
          inline: false
        },
        {
          name: '🧹 /purge',
          value: 'Clear all messages in the current channel and send confirmation\n**Permission:** Admin Only',
          inline: false
        },
        {
          name: '📦 /stock',
          value: 'View available Nitro products with interactive buttons\n**Permission:** Admin Only',
          inline: false
        },
        {
          name: '📖 /help',
          value: 'Show this help message\n**Permission:** Everyone',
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
