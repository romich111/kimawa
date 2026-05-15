const { EmbedBuilder } = require('discord.js');
const { createProductEmbed } = require('../utils/helpers');
const { getProductById } = require('../utils/productManager');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (!interaction.isButton()) return;

    // Handle product buttons
    if (interaction.customId.startsWith('product_')) {
      const productId = interaction.customId.replace('product_', '');
      const product = getProductById(productId);

      if (!product) {
        return interaction.reply({
          content: '❌ Product not found!',
          ephemeral: true
        });
      }

      const productEmbed = createProductEmbed(product);

      await interaction.reply({
        embeds: [productEmbed],
        ephemeral: true
      });
    }
  }
};
