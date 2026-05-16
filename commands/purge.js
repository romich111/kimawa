const { SlashCommandBuilder, ChannelType } = require('discord.js');
const { hasAdminPermission, createPurgeEmbed } = require('../utils/helpers');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('Clear all messages in the current channel')
    .setDefaultMemberPermissions(0),

  async execute(interaction) {
    if (!hasAdminPermission(interaction.member)) {
      return interaction.reply({
        content: 'You do not have permission to use this command.',
        ephemeral: true
      });
    }

    await interaction.deferReply();

    try {
      const channel = interaction.channel;
      let deletedCount = 0;
      let fetchedMessages;

      while (true) {
        fetchedMessages = await channel.messages.fetch({ limit: 100 });
        if (fetchedMessages.size === 0) break;

        const deleted = await channel.bulkDelete(fetchedMessages, true);
        deletedCount += deleted.size;
      }

      const purgeEmbed = createPurgeEmbed(deletedCount, interaction.user);
      await channel.send({ embeds: [purgeEmbed] });
      
      await interaction.editReply({
        content: `Purged ${deletedCount} messages.`,
        ephemeral: true
      });
    } catch (error) {
      console.error('Purge command error:', error);
      await interaction.editReply({
        content: 'Error purging messages.',
        ephemeral: true
      });
    }
  }
};
