require('dotenv').config();

const { REST, Routes } = require('discord.js');
const fs = require('fs');

const commands = [];
const commandFiles = fs.readdirSync('./commands').filter(f => f.endsWith('.js'));

console.log('🚀 INICIANDO REGISTRO DE COMANDOS...\n');

for (const file of commandFiles) {
  try {
    const command = require(`./commands/${file}`);
    commands.push(command.data.toJSON());
    console.log(`✅ [OK] ${command.data.name}`);
  } catch (err) {
    console.log(`❌ [ERR] ${file} → ${err.message}`);
  }
}

console.log(`\n📦 TOTAL: ${commands.length}\n`);

const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

(async () => {
  try {
    console.log('🔄 REGISTRANDO COMANDOS...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: commands }
    );

    console.log(`🎉 ${commands.length} comandos registrados`);
  } catch (error) {
    console.error(error);
  }
})();