// ============================================================
// 📊 RANGOS - ESCALA AÑADIENDO NUEVOS RANGOS AQUÍ
// ============================================================

// Rangos de PvP (en millones)
const PVP_RANGOS = {
  NULO: { min: 0, max: 10, simbolo: '🥚', nombre: 'Nulo' },
  MUY_BAJO: { min: 10, max: 50, simbolo: '🐣', nombre: 'Muy bajo' },
  BAJO: { min: 50, max: 100, simbolo: '🌱', nombre: 'Bajo' },
  BAJO_MEDIO: { min: 100, max: 200, simbolo: '🌿', nombre: 'Bajo-Medio' },
  MEDIO: { min: 200, max: 400, simbolo: '📈', nombre: 'Medio' },
  MEDIO_ALTO: { min: 400, max: 700, simbolo: '📊', nombre: 'Medio-Alto' },
  ALTO: { min: 700, max: 1000, simbolo: '⚔️', nombre: 'Alto' },
  MUY_ALTO: { min: 1000, max: 2000, simbolo: '🔥', nombre: 'Muy alto' },
  LEGENDARIO: { min: 2000, max: Infinity, simbolo: '💀', nombre: 'Legendario' }
};

// Rangos de PvE (en millones)
const PVE_RANGOS = {
  NULO: { min: 0, max: 50, simbolo: '🥚', nombre: 'Nulo' },
  BAJO: { min: 50, max: 200, simbolo: '🌱', nombre: 'Bajo' },
  MEDIO_BAJO: { min: 200, max: 500, simbolo: '📈', nombre: 'Medio-Bajo' },
  MEDIO: { min: 500, max: 1000, simbolo: '📊', nombre: 'Medio' },
  MEDIO_ALTO: { min: 1000, max: 2000, simbolo: '⚔️', nombre: 'Medio-Alto' },
  ALTO: { min: 2000, max: 3000, simbolo: '🔥', nombre: 'Alto' },
  MUY_ALTO: { min: 3000, max: 5000, simbolo: '💀', nombre: 'Muy alto' },
  LEGENDARIO: { min: 5000, max: Infinity, simbolo: '👑', nombre: 'Legendario' }
};

// Rangos de KD
const KD_RANGOS = {
  PESIMO: { min: 0, max: 0.5, simbolo: '💀', nombre: 'Pésimo' },
  MALO: { min: 0.5, max: 0.8, simbolo: '📉', nombre: 'Malo' },
  NORMAL_BAJO: { min: 0.8, max: 1.0, simbolo: '📊', nombre: 'Normal-bajo' },
  NORMAL: { min: 1.0, max: 1.3, simbolo: '✅', nombre: 'Normal' },
  NORMAL_ALTO: { min: 1.3, max: 1.6, simbolo: '👍', nombre: 'Normal-alto' },
  BUENO: { min: 1.6, max: 2.0, simbolo: '🔥', nombre: 'Bueno' },
  MUY_BUENO: { min: 2.0, max: 2.5, simbolo: '⚔️', nombre: 'Muy bueno' },
  EXCELENTE: { min: 2.5, max: 4.0, simbolo: '💀', nombre: 'Excelente' },
  DIOS: { min: 4.0, max: Infinity, simbolo: '🏆', nombre: 'Dios' }
};

function getSimbolo(valor, rangos) {
  for (const [key, rango] of Object.entries(rangos)) {
    if (valor >= rango.min && valor < rango.max) {
      return { simbolo: rango.simbolo, nombre: rango.nombre, rango: key };
    }
  }
  return { simbolo: '❓', nombre: 'Desconocido', rango: null };
}

module.exports = { PVP_RANGOS, PVE_RANGOS, KD_RANGOS, getSimbolo };