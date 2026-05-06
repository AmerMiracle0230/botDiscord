const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.commands = new Map();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  try {
    const command = require(path.join(commandsPath, file));
    if (command.data && command.execute) {
      client.commands.set(command.data.name, command);
      console.log(`✅ Comando cargado: ${command.data.name}`);
    }
  } catch (err) {
    console.log(`❌ Error en ${file}: ${err.message}`);
  }
}

client.once('clientReady', () => {
  console.log(`✅ ${client.user.tag} está lista!`);
  console.log(`📡 Comandos: ${client.commands.size}`);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (err) {
    console.error(err);
    await interaction.reply({ content: '❌ Error', ephemeral: true });
  }
});

client.login('MTUwMDgxODE0NjY4NzQ1NTM0NA.GCe2IT.R2KvPy5Y6H_sBmLPE8pi_xlfVzgUUdWQGjyeNk');