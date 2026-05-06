// ============================================================
// 📏 FORMATOS - ESCALA AÑADIENDO NUEVOS FORMATOS AQUÍ
// ============================================================

function formatNumber(num) {
  if (!num || num === 0) return '0';
  if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
  return num.toString();
}

function getRatioTexto(ratioNum) {
  const porcentaje = Math.round((ratioNum - 1) * 100);
  if (ratioNum >= 1) return `📈 +${porcentaje}% más kills que muertes`;
  const perdida = Math.round((1 - ratioNum) * 100);
  return `📉 -${perdida}% menos kills que muertes`;
}

function getFechaTexto(fechaISO) {
  const fecha = new Date(fechaISO);
  const ahora = new Date();
  const ayer = new Date(ahora);
  ayer.setDate(ayer.getDate() - 1);
  
  if (fecha.toDateString() === ahora.toDateString()) {
    return `HOY • ${fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;
  } else if (fecha.toDateString() === ayer.toDateString()) {
    return `AYER • ${fecha.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`;
  } else {
    return fecha.toLocaleDateString('es-ES');
  }
}

module.exports = { formatNumber, getRatioTexto, getFechaTexto };