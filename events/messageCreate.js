const { Events, EmbedBuilder } = require('discord.js');
const { shouldCensorMessage } = require('../utils/censorManager');
const { isPromotion, addWarning, getWarnings } = require('../utils/antiSpamManager');

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;

    let shouldDelete = false;
    let reason = null;

    // Check for censored words
    if (shouldCensorMessage(message.content)) {
      shouldDelete = true;
      reason = 'Censored word detected';
    }

    // Check for promotion/spam
    if (isPromotion(message.content)) {
      shouldDelete = true;
      reason = 'Promotion/spam not allowed in shop server';

      // Add warning to user
      const warnings = addWarning(message.author.id);
      
      if (warnings >= 3) {
        try {
          await message.author.send(`You have been warned ${warnings} times for spam/promotion. Continued violation may result in server action.`);
        } catch (e) {
          console.log('Could not DM user');
        }
      }
    }

    // Delete message if needed
    if (shouldDelete) {
      try {
        await message.delete();
        
        // Notify user via DM or reaction
        try {
          await message.author.send(`Message deleted from shop server.\nReason: ${reason}`);
        } catch (e) {
          await message.channel.send(`${message.author}, your message was deleted. Reason: ${reason}`).then(msg => {
            setTimeout(() => msg.delete(), 5000);
          });
        }
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  }
};
