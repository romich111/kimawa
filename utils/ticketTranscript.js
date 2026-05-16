const { EmbedBuilder, AttachmentBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

async function generateTranscript(channel, userId) {
  try {
    const messages = await channel.messages.fetch({ limit: 100 });
    const sortedMessages = messages.sort((a, b) => a.createdTimestamp - b.createdTimestamp);

    let transcript = `TICKET TRANSCRIPT\n`;
    transcript += `Channel: ${channel.name}\n`;
    transcript += `User: ${channel.topic || 'N/A'}\n`;
    transcript += `Created: ${channel.createdAt.toLocaleString()}\n`;
    transcript += `Closed: ${new Date().toLocaleString()}\n`;
    transcript += `${'='.repeat(60)}\n\n`;

    for (const [id, message] of sortedMessages) {
      const timestamp = message.createdAt.toLocaleString();
      const author = message.author.username;
      const content = message.content || '(No content)';

      transcript += `[${timestamp}] ${author}: ${content}\n`;

      if (message.attachments.size > 0) {
        message.attachments.forEach(attachment => {
          transcript += `  -> Attachment: ${attachment.name} (${attachment.size} bytes)\n`;
        });
      }

      if (message.embeds.length > 0) {
        transcript += `  -> Embed: ${message.embeds[0].title || 'Untitled'}\n`;
      }
    }

    const buffer = Buffer.from(transcript);
    return buffer;
  } catch (error) {
    console.error('Transcript error:', error);
    return null;
  }
}

async function sendTranscript(channel, transcriptChannel, userId) {
  try {
    const buffer = await generateTranscript(channel, userId);
    if (!buffer) return false;

    const timestamp = new Date().toLocaleString();
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('Ticket Transcript')
      .setDescription(`Channel: ${channel.name}`)
      .addFields(
        {
          name: 'User',
          value: `<@${userId}>`,
          inline: true
        },
        {
          name: 'Closed',
          value: timestamp,
          inline: true
        },
        {
          name: 'Messages',
          value: String(channel.messages.cache.size),
          inline: true
        }
      )
      .setTimestamp();

    const file = new AttachmentBuilder(buffer, { name: `transcript-${channel.name}.txt` });

    await transcriptChannel.send({
      embeds: [embed],
      files: [file]
    });

    return true;
  } catch (error) {
    console.error('Send transcript error:', error);
    return false;
  }
}

module.exports = {
  generateTranscript,
  sendTranscript
};
