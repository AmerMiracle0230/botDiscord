const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('perfil')
    .setDescription('🎮 Tu perfil personal de Albion Online'),

  async execute(interaction) {
    await interaction.reply('🎮 ¡Comando perfil funcionando! Usa `/stats nombre:jugador` para ver stats reales.');
  }
};