const { REST, Routes } = require('discord.js');
const fs = require('fs');

const commands = [];
const commandFiles = fs.readdirSync('./commands').filter(f => f.endsWith('.js'));

console.log('🚀 INICIANDO REGISTRO DE COMANDOS...\n');

for (const file of commandFiles) {
  try {
    const command = require(`./commands/${file}`);
    commands.push(command.data.toJSON());
    console.log(`✅ [OK] ${command.data.name.padEnd(15)} → ${command.data.description}`);
  } catch (err) {
    console.log(`❌ [ERR] ${file} → ${err.message}`);
  }
}

console.log(`\n📦 TOTAL: ${commands.length} comandos cargados\n`);

const TOKEN = 'MTUwMDgxODE0NjY4NzQ1NTM0NA.GCe2IT.R2KvPy5Y6H_sBmLPE8pi_xlfVzgUUdWQGjyeNk';
const CLIENT_ID = '1500818146687455344';
const GUILD_ID = '1357724064961003772';

const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    console.log('🔄 REGISTRANDO EN SERVICIO...');
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );
    console.log(`\n🎉 ¡${commands.length} COMANDOS REGISTRADOS!`);
    console.log('📋 LISTA: ' + commands.map(c => `/${c.name}`).join(', '));
  } catch (error) {
    console.error('❌ ERROR FATAL:', error);
  }
})();