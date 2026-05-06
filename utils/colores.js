// ============================================================
// 🎨 COLORES - ESCALA AÑADIENDO NUEVOS COLORES AQUÍ
// ============================================================

function getColor(ratioNum) {
  if (ratioNum >= 5) return 0xFFD700;    // Dorado (Dios)
  if (ratioNum >= 4) return 0xFF1493;    // Rosa fuerte (Excelente)
  if (ratioNum >= 3) return 0xFF69B4;    // Rosa (Muy bueno)
  if (ratioNum >= 2) return 0xFFA500;    // Naranja (Bueno)
  if (ratioNum >= 1.5) return 0xFFFF00;  // Amarillo (Normal-alto)
  if (ratioNum >= 1) return 0x00FF00;    // Verde (Normal)
  if (ratioNum >= 0.8) return 0xAAAAAA;  // Gris (Malo)
  return 0x888888;                       // Gris oscuro (Pésimo)
}

function getEtiquetaRatio(ratioNum) {
  if (ratioNum >= 5) return '🏆 DIOS';
  if (ratioNum >= 4) return '💀 PELIGROSO';
  if (ratioNum >= 3) return '🔥 MUY BUENO';
  if (ratioNum >= 2) return '✅ BUENO';
  if (ratioNum >= 1.5) return '👍 NORMAL-ALTO';
  if (ratioNum >= 1) return '📊 NORMAL';
  if (ratioNum >= 0.8) return '📉 MALO';
  return '🎯 CARNIZA';
}

module.exports = { getColor, getEtiquetaRatio };