const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

function createTicketPanel() {
  const embed = new EmbedBuilder()
    .setColor(0x5865F2)
    .setTitle('Open a Ticket')
    .setDescription('Select a category below to open a ticket. A staff member will be with you shortly.')
    .addFields(
      {
        name: 'Purchase',
        value: 'payments, orders, billing questions',
        inline: false
      },
      {
        name: 'Support',
        value: 'account help, technical issues',
        inline: false
      },
      {
        name: 'Other',
        value: 'anything that does not fit the above',
        inline: false
      }
    )
    .setImage('https://media.discordapp.net/attachments/1111111111111111111/2222222222222222222/ticket-banner.png')
    .setFooter({ text: 'One ticket per user. Do not abuse the system.' })
    .setTimestamp();

  const buttons = new ActionRowBuilder()
    .addComponents(
      new ButtonBuilder()
        .setCustomId('ticket_purchase')
        .setLabel('Purchase')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId('ticket_support')
        .setLabel('Support')
        .setStyle(ButtonStyle.Primary),
      new ButtonBuilder()
        .setCustomId('ticket_other')
        .setLabel('Other')
        .setStyle(ButtonStyle.Primary)
    );

  return { embed, buttons };
}

module.exports = {
  createTicketPanel
};
