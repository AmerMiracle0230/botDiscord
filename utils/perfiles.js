// ============================================================
// 💾 PERFILES - GESTIÓN DEL ARCHIVO perfiles.json
// ============================================================

const fs = require('fs');
const PERFILES_FILE = './perfiles.json';

function cargarPerfiles() {
  if (!fs.existsSync(PERFILES_FILE)) return {};
  try {
    const contenido = fs.readFileSync(PERFILES_FILE, 'utf8');
    if (!contenido || contenido.trim() === '') return {};
    return JSON.parse(contenido);
  } catch (error) {
    return {};
  }
}

function guardarPerfil(nombre, id, data, stats) {
  try {
    const perfiles = cargarPerfiles();
    perfiles[nombre.toLowerCase()] = {
      id: id, nombre: data.Name, guild: data.GuildName, alliance: data.AllianceName,
      killFame: data.KillFame || 0, deathFame: data.DeathFame || 0,
      pveFame: stats?.PvE?.Total || 0,
      gatheringFame: stats?.Gathering?.All?.Total || 0,
      craftingFame: stats?.Crafting?.Total || 0,
      fishingFame: stats?.FishingFame || 0, farmingFame: stats?.FarmingFame || 0,
      ultimaActualizacion: new Date().toISOString()
    };
    fs.writeFileSync(PERFILES_FILE, JSON.stringify(perfiles, null, 2));
  } catch (error) {}
}

module.exports = { cargarPerfiles, guardarPerfil };