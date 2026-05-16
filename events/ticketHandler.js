const { ButtonInteraction, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');
const { hasOpenTicket, createTicket } = require('../utils/ticketManager');
const { sendTranscript, generateTranscript } = require('../utils/ticketTranscript');

module.exports = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (!interaction.isButton()) return;

    // Handle ticket creation buttons
    if (interaction.customId.startsWith('ticket_')) {
      const category = interaction.customId.replace('ticket_', '');

      if (hasOpenTicket(interaction.user.id)) {
        return interaction.reply({
          content: 'You already have an open ticket.',
          ephemeral: true
        });
      }

      try {
        await interaction.deferReply({ ephemeral: true });

        const guild = interaction.guild;
        const categoryId = process.env.TICKET_CATEGORY;

        // Create ticket channel
        const ticketChannel = await guild.channels.create({
          name: `${category}-${interaction.user.username}`,
          type: 0,
          parent: categoryId,
          permissionOverwrites: [
            {
              id: guild.id,
              deny: [PermissionFlagsBits.ViewChannel]
            },
            {
              id: interaction.user.id,
              allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory]
            }
          ]
        });

        // Create ticket record
        createTicket(interaction.user.id, category, ticketChannel.id);

        // Send welcome embed
        const embed = new EmbedBuilder()
          .setColor(0x5865F2)
          .setTitle(`${category.toUpperCase()} Ticket`)
          .setDescription(`Welcome ${interaction.user}! A staff member will assist you shortly.`)
          .addFields(
            {
              name: 'Category',
              value: category,
              inline: true
            },
            {
              name: 'Status',
              value: 'Open',
              inline: true
            }
          )
          .setTimestamp();

        const closeButton = new ButtonBuilder()
          .setCustomId('close_ticket_button')
          .setLabel('Close Ticket')
          .setStyle(ButtonStyle.Danger);

        const row = new ActionRowBuilder().addComponents(closeButton);

        await ticketChannel.send({ embeds: [embed], components: [row] });

        await interaction.editReply({
          content: `Ticket created: ${ticketChannel}`,
          ephemeral: true
        });
      } catch (error) {
        console.error('Ticket creation error:', error);
        await interaction.editReply({
          content: 'Error creating ticket.',
          ephemeral: true
        });
      }
    }

    // Handle close button
    if (interaction.customId === 'close_ticket_button') {
      try {
        await interaction.deferReply();

        const channel = interaction.channel;
        const transcriptChannel = await interaction.guild.channels.fetch().then(c => c.find(ch => ch.name === 'transcripts'));

        if (transcriptChannel) {
          const userId = channel.permissionOverwrites.cache.find(p => !p.deny.has('ViewChannel'))?.id;
          await sendTranscript(channel, transcriptChannel, userId);
        }

        await interaction.editReply('Ticket closed. Saving transcript...');

        setTimeout(async () => {
          try {
            await channel.delete();
          } catch (error) {
            console.error('Error deleting channel:', error);
          }
        }, 3000);
      } catch (error) {
        console.error('Close ticket error:', error);
        await interaction.reply({
          content: 'Error closing ticket.',
          ephemeral: true
        });
      }
    }
  }
};
