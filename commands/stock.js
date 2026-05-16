const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const { hasAdminPermission } = require('../utils/helpers');
const { getProducts } = require('../utils/productManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stock')
    .setDescription('View available Nitro products and stock')
    .setDefaultMemberPermissions(0),

  async execute(interaction) {
    if (!hasAdminPermission(interaction.member)) {
      return interaction.reply({
        content: 'You do not have permission to use this command.',
        ephemeral: true
      });
    }

    try {
      const products = getProducts();

      const buttons = products.map(product =>
        new ButtonBuilder()
          .setCustomId(`product_${product.id}`)
          .setLabel(product.name)
          .setStyle(ButtonStyle.Primary)
      );

      const rows = [];
      for (let i = 0; i < buttons.length; i += 5) {
        rows.push(
          new ActionRowBuilder().addComponents(buttons.slice(i, i + 5))
        );
      }

      await interaction.reply({
        content: 'Select a product:',
        components: rows
      });
    } catch (error) {
      console.error('Stock command error:', error);
      await interaction.reply({
        content: 'Error fetching stock information.',
        ephemeral: true
      });
    }
  }
};
