const { Events } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    if (!interaction.isChatInputCommand()) return;

    // Load and execute command
    const commandPath = path.join(__dirname, `../commands/${interaction.commandName}.js`);
    
    if (!fs.existsSync(commandPath)) {
      console.log(`Command file for ${interaction.commandName} not found`);
      return;
    }

    try {
      const command = require(commandPath);
      await command.execute(interaction);
    } catch (error) {
      console.error(`Error executing command ${interaction.commandName}:`, error);
      
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp({
          content: '❌ There was an error executing this command!',
          ephemeral: true
        });
      } else {
        await interaction.reply({
          content: '❌ There was an error executing this command!',
          ephemeral: true
        });
      }
    }
  }
};
