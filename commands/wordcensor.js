const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { hasAdminPermission } = require('../utils/helpers');
const { getCensoredWords, addCensoredWord, removeCensoredWord } = require('../utils/censorManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('wordcensor')
    .setDescription('Manage word censoring (max 15 words)')
    .addSubcommand(subcommand =>
      subcommand
        .setName('add')
        .setDescription('Add a word to censor')
        .addStringOption(option =>
          option
            .setName('word')
            .setDescription('Word to censor')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('remove')
        .setDescription('Remove a censored word')
        .addStringOption(option =>
          option
            .setName('word')
            .setDescription('Word to remove from censor list')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('list')
        .setDescription('Show all censored words')
    )
    .setDefaultMemberPermissions(0),

  async execute(interaction) {
    if (!hasAdminPermission(interaction.member)) {
      return interaction.reply({
        content: 'You do not have permission to use this command.',
        ephemeral: true
      });
    }

    const subcommand = interaction.options.getSubcommand();
    const censored = getCensoredWords();

    if (subcommand === 'add') {
      const word = interaction.options.getString('word').toLowerCase();

      if (censored.length >= 15) {
        return interaction.reply({
          content: 'Maximum 15 words can be censored. Remove one to add another.',
          ephemeral: true
        });
      }

      if (censored.includes(word)) {
        return interaction.reply({
          content: `Word "${word}" is already censored.`,
          ephemeral: true
        });
      }

      addCensoredWord(word);
      return interaction.reply({
        content: `Added "${word}" to censor list (${censored.length + 1}/15).`,
        ephemeral: true
      });
    }

    if (subcommand === 'remove') {
      const word = interaction.options.getString('word').toLowerCase();

      if (!censored.includes(word)) {
        return interaction.reply({
          content: `Word "${word}" is not in censor list.`,
          ephemeral: true
        });
      }

      removeCensoredWord(word);
      return interaction.reply({
        content: `Removed "${word}" from censor list.`,
        ephemeral: true
      });
    }

    if (subcommand === 'list') {
      if (censored.length === 0) {
        return interaction.reply({
          content: 'No words are currently censored.',
          ephemeral: true
        });
      }

      return interaction.reply({
        content: `Censored words (${censored.length}/15):\n${censored.map(w => `• ${w}`).join('\n')}`,
        ephemeral: true
      });
    }
  }
};
