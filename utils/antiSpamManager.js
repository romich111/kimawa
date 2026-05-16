const fs = require('fs');
const path = require('path');

const antiSpamPath = path.join(__dirname, '../data/antispam.json');

const SPAM_KEYWORDS = [
  'free nitro',
  'free boost',
  'discord nitro',
  'buy nitro',
  'sell nitro',
  'discord server',
  'join my server',
  'check my server',
  'http',
  'https',
  'invite',
  'discord.gg',
  'discord.com',
  'telegram',
  'instagram',
  'youtube',
  'twitch',
  '@everyone',
  '@here'
];

function isPromotion(content) {
  const lower = content.toLowerCase();
  
  for (const keyword of SPAM_KEYWORDS) {
    if (lower.includes(keyword)) {
      return true;
    }
  }
  
  // Check for excessive mentions
  const mentions = (content.match(/@/g) || []).length;
  if (mentions > 3) return true;
  
  // Check for excessive caps
  const caps = (content.match(/[A-Z]/g) || []).length;
  if (caps > content.length * 0.6 && content.length > 10) return true;
  
  return false;
}

function initializeAntiSpam() {
  if (!fs.existsSync(antiSpamPath)) {
    fs.writeFileSync(antiSpamPath, JSON.stringify({ warnings: {} }, null, 2));
  }
}

function addWarning(userId) {
  initializeAntiSpam();
  const data = JSON.parse(fs.readFileSync(antiSpamPath, 'utf8'));
  data.warnings[userId] = (data.warnings[userId] || 0) + 1;
  fs.writeFileSync(antiSpamPath, JSON.stringify(data, null, 2));
  return data.warnings[userId];
}

function getWarnings(userId) {
  initializeAntiSpam();
  const data = JSON.parse(fs.readFileSync(antiSpamPath, 'utf8'));
  return data.warnings[userId] || 0;
}

function resetWarnings(userId) {
  initializeAntiSpam();
  const data = JSON.parse(fs.readFileSync(antiSpamPath, 'utf8'));
  delete data.warnings[userId];
  fs.writeFileSync(antiSpamPath, JSON.stringify(data, null, 2));
}

module.exports = {
  isPromotion,
  addWarning,
  getWarnings,
  resetWarnings
};
