const fs = require('fs');
const path = require('path');

const censorPath = path.join(__dirname, '../data/censor.json');

function initializeCensor() {
  if (!fs.existsSync(censorPath)) {
    fs.writeFileSync(censorPath, JSON.stringify({ words: [] }, null, 2));
  }
}

function getCensoredWords() {
  initializeCensor();
  const data = fs.readFileSync(censorPath, 'utf8');
  return JSON.parse(data).words || [];
}

function addCensoredWord(word) {
  const words = getCensoredWords();
  if (!words.includes(word.toLowerCase())) {
    words.push(word.toLowerCase());
    fs.writeFileSync(censorPath, JSON.stringify({ words }, null, 2));
  }
}

function removeCensoredWord(word) {
  let words = getCensoredWords();
  words = words.filter(w => w !== word.toLowerCase());
  fs.writeFileSync(censorPath, JSON.stringify({ words }, null, 2));
}

function shouldCensorMessage(content) {
  const words = getCensoredWords();
  const lowerContent = content.toLowerCase();
  
  for (const word of words) {
    const regex = new RegExp(`\\b${word}\\b`, 'gi');
    if (regex.test(lowerContent)) {
      return true;
    }
  }
  return false;
}

module.exports = {
  getCensoredWords,
  addCensoredWord,
  removeCensoredWord,
  shouldCensorMessage
};
