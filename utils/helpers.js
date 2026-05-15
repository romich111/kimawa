const fs = require('fs');
const path = require('path');
const config = require('../data/config.json');

function hasAdminPermission(member) {
  if (!member) return false;
  
  // Check if user is owner
  if (member.guild.ownerId === member.id) return true;
  
  // Check if user has admin roles
  const adminRoles = config.adminRoles || ['Admin', 'Moderator'];
  return member.roles.cache.some(role => adminRoles.includes(role.name));
}

function createPurgeEmbed(clearedCount, clearer) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return {
    color: 0x2f3136,
    title: '🧹 Channel Purged',
    description: `This channel was purged by <@${clearer.id}>.`,
    fields: [
      {
        name: 'Messages Cleared',
        value: `${clearedCount} message(s)`,
        inline: true
      },
      {
        name: 'Executed by',
        value: clearer.username,
        inline: true
      }
    ],
    footer: {
      text: `${dateStr} at ${timeStr}`
    },
    timestamp: now.toISOString()
  };
}

function createProductEmbed(product) {
  return {
    color: 0x5865F2,
    title: `📦 ${product.name}`,
    description: product.description,
    fields: [
      {
        name: '⏱️ Duration',
        value: product.duration,
        inline: true
      },
      {
        name: '💰 Price',
        value: `${product.currency}${product.price}`,
        inline: true
      },
      {
        name: '📊 Stock Available',
        value: `${product.stock} in stock`,
        inline: false
      }
    ],
    footer: {
      text: 'Kimawa Helper - Nitro Shop'
    },
    timestamp: new Date().toISOString()
  };
}

module.exports = {
  hasAdminPermission,
  createPurgeEmbed,
  createProductEmbed
};
