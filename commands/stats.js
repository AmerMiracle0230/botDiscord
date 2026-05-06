const { SlashCommandBuilder, EmbedBuilder, AttachmentBuilder } = require('discord.js');
const { cargarPerfiles, guardarPerfil } = require('../utils/perfiles');
const { formatNumber, getRatioTexto, getFechaTexto } = require('../utils/formatos');
const { getColor, getEtiquetaRatio } = require('../utils/colores');
const { getNotaPersonalizada } = require('../utils/notas');

const regionNames = {
  america: 'AMERICA',
  europe: 'EUROPE',
  asia: 'ASIA'
};

// ========== FUNCIONES DE COLOR PARA NÚMEROS SEGÚN CONTEXTO ==========
function colorNumeroFama(valor) {
  const num = parseFloat(valor);
  if (num >= 1e9) return `**\`👑 ${formatNumber(valor)}\`**`;     // Corona para billones (rey del juego)
  if (num >= 1e6) return `**\`💎 ${formatNumber(valor)}\`**`;     // Diamante para millones (valioso)
  if (num >= 1e3) return `**\`🍀 ${formatNumber(valor)}\`**`;     // Trébol para miles (suerte)
  return `**\`◻️ ${formatNumber(valor)}\`**`;
}

function colorNumeroPvP(valor) {
  const num = parseFloat(valor);
  if (num >= 1e9) return `**\`⚔️ ${formatNumber(valor)}\`**`;     // Espadas para billones en PvP
  if (num >= 1e6) return `**\`💀 ${formatNumber(valor)}\`**`;     // Calavera para millones (muertos)
  if (num >= 1e3) return `**\`🗡️ ${formatNumber(valor)}\`**`;     // Daga para miles
  return `**\`◻️ ${formatNumber(valor)}\`**`;
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('stats')
    .setDescription('⚔️ Estadísticas completas de Albion Online')
    .addStringOption(option =>
      option.setName('nombre')
        .setDescription('Nombre del jugador')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('region')
        .setDescription('Servidor')
        .setRequired(false)
        .addChoices(
          { name: '🌎 AMERICA', value: 'america' },
          { name: '🌍 EUROPE', value: 'europe' },
          { name: '🌏 ASIA', value: 'asia' }
        )),

  async execute(interaction) {
    const nombre = interaction.options.getString('nombre');
    const region = interaction.options.getString('region') || 'americas';
    const regionNombre = region === 'americas' ? 'AMERICA' : region.toUpperCase();
    
    await interaction.deferReply();
    await interaction.editReply(`🔍 Buscando a **${nombre}** en ${regionNombre}...`);

    try {
      let apiBase;
      if (region === 'europe') apiBase = 'https://gameinfo-ams.albiononline.com/api/gameinfo';
      else if (region === 'asia') apiBase = 'https://gameinfo-sgp.albiononline.com/api/gameinfo';
      else apiBase = 'https://gameinfo.albiononline.com/api/gameinfo';

      const perfiles = cargarPerfiles();
      const clave = nombre.toLowerCase();
      let playerId, playerData, playerStats;

      if (perfiles[clave] && perfiles[clave].id) {
        playerId = perfiles[clave].id;
        const playerRes = await fetch(`${apiBase}/players/${playerId}`, {
          headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        playerData = await playerRes.json();
        playerStats = playerData.LifetimeStatistics;
        guardarPerfil(nombre, playerId, playerData, playerStats);
      } else {
        const searchRes = await fetch(`${apiBase}/search?q=${encodeURIComponent(nombre)}`, {
          headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        
        if (!searchRes.ok || !searchRes.headers.get('content-type')?.includes('application/json')) {
          return interaction.editReply(`❌ **${nombre}** no existe o no es un nombre válido.`);
        }
        
        const searchData = await searchRes.json();
        if (!searchData.players || searchData.players.length === 0) {
          return interaction.editReply(`❌ **${nombre}** no se encuentra en ${regionNombre}`);
        }
        
        playerId = searchData.players[0].Id;
        const playerRes = await fetch(`${apiBase}/players/${playerId}`, {
          headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        playerData = await playerRes.json();
        playerStats = playerData.LifetimeStatistics;
        guardarPerfil(nombre, playerId, playerData, playerStats);
      }

      // DATOS
      const killFame = playerData.KillFame || 0;
      const deathFame = playerData.DeathFame || 0;
      const ratioNum = deathFame > 0 ? killFame / deathFame : 0;
      const ratio = ratioNum.toFixed(2);
      
      const pveFame = playerStats?.PvE?.Total || 0;
      const gatheringFame = playerStats?.Gathering?.All?.Total || 0;
      const craftingFame = playerStats?.Crafting?.Total || 0;
      const fishingFame = playerStats?.FishingFame || 0;
      const farmingFame = playerStats?.FarmingFame || 0;
      
      const totalFame = killFame + pveFame + gatheringFame + craftingFame + fishingFame + farmingFame;
      const color = getColor(ratioNum);
      const etiquetaRatio = getEtiquetaRatio(ratioNum);
      const textoRatio = getRatioTexto(ratioNum);
      const { nota, emoji, gif, comentario } = getNotaPersonalizada(killFame, pveFame, ratioNum);
      
      const fechaTexto = getFechaTexto(playerStats?.Timestamp || new Date().toISOString());
      const avatarUrl = `https://render.albiononline.com/v1/player/${playerId}.png`;

      if (killFame === 0 && deathFame === 0 && pveFame === 0) {
        return interaction.editReply(`❌ **${nombre}** no tiene datos registrados en Albion Online`);
      }

      // ========== GIF ==========
      let gifNota = null;
      try {
        gifNota = new AttachmentBuilder(`./assets/${gif}`);
      } catch(e) {}

      let gremioTexto = playerData.GuildName || 'SIN GREMIO';
      let alianzaTexto = playerData.AllianceName || '';
      let descripcion = `🏰 **${gremioTexto}**`;
      if (alianzaTexto) descripcion += `     🤝 **${alianzaTexto}**`;

      // ========== EMBED CON EMOJIS SEGÚN CONTEXTO ==========
      const embed = new EmbedBuilder()
        .setColor(color)
        .setTitle(`${emoji}  ${playerData.Name}  ${emoji}`)
        .setDescription(descripcion)
        .setThumbnail(avatarUrl)
        
        // ========== FAMAS (con emojis elegantes) ==========
        .addFields(
          { name: '══════════════ 🏆 𝐅𝐀𝐌𝐀 🏆 ══════════════', value: ' ', inline: false },
          { name: '🏆 TOTAL', value: colorNumeroFama(totalFame), inline: true },
          { name: '⚔️ PVE', value: colorNumeroFama(pveFame), inline: true },
          { name: '🌿 GATHERING', value: colorNumeroFama(gatheringFame), inline: true },
          { name: '🔨 CRAFTING', value: colorNumeroFama(craftingFame), inline: true },
          { name: '🎣 FISHING', value: colorNumeroFama(fishingFame), inline: true },
          { name: '🌾 FARMING', value: colorNumeroFama(farmingFame), inline: true }
        )
        
        .addFields({ name: ' ', value: ' ', inline: false })
        
        // ========== COMBATE (con emojis de PvP) ==========
        .addFields(
          { name: '══════════════ 📊 𝐂𝐎𝐌𝐁𝐀𝐓𝐄 📊 ══════════════', value: ' ', inline: false },
          { name: '⚔️ KILL FAME', value: colorNumeroPvP(killFame), inline: true },
          { name: '💀 DEATH FAME', value: colorNumeroPvP(deathFame), inline: true },
          { name: ' ', value: ' ', inline: true },
          { name: '📊 RATIO K/D', value: `**\`🟣 ${ratio} → ${etiquetaRatio}\`**`, inline: false },
          { name: '📈 ANÁLISIS', value: `**\`🔵 ${textoRatio}\`**`, inline: false }
        )
        
        .addFields({ name: ' ', value: ' ', inline: false })
        
        // ========== NOTA ==========
        .addFields(
          { name: '══════════════ 📝 𝐍𝐎𝐓𝐀 📝 ══════════════', value: ' ', inline: false },
          { name: '🏷️ PERFIL', value: `\`\`\`md\n${nota}\`\`\``, inline: false },
          { name: '💬 COMENTARIO', value: `\`\`\`fix\n${comentario}\`\`\``, inline: false }
        )
        
        .setImage(`attachment://${gif}`)
        .setFooter({ 
          text: `🌎 SERVIDOR: ${regionNombre}  •  📅 ACTUALIZADO: ${fechaTexto}`,
          iconURL: 'https://cdn.discordapp.com/emojis/1051518958702440529.png'
        })
        .setTimestamp();

      // ========== ENVIAR ==========
      const archivos = [];
      if (gifNota) archivos.push(gifNota);
      
      await interaction.editReply({ 
        content: null,
        embeds: [embed],
        files: archivos
      });
      
    } catch (error) {
      console.error('❌ Error:', error);
      await interaction.editReply('❌ Error al obtener estadísticas.');
    }
  }
};