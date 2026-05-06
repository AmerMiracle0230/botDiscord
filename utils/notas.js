// ============================================================
// 🏷️ NOTAS - VERSIÓN PRECISA CON GIFS DIFERENTES POR NOTA
// ============================================================

function getNotaPersonalizada(killFame, pveFame, ratioNum) {
  const pvpM = killFame / 1000000;
  const pveM = pveFame / 1000000;
  
  // ============================================================
  // SECCIÓN 1: PvP MÍTICO (>20B - TOP MUNDIAL)
  // ============================================================
  if (pvpM > 20000 && ratioNum > 2.5) {
    return { nota: '⭐ "DIOS DEL PVP - Leyenda absoluta"', emoji: '⭐', gif: 'dios.gif',
      comentario: '⭐ DIOS DEL PVP. Es una leyenda viviente de Albion Online. Con más de 20 BILLONES de fama PvP, ha masacrado a incontables enemigos. Es el jugador más temido del servidor. Si te cruzas con él, acepta tu destino.' };
  }
  if (pvpM > 20000 && ratioNum > 1.5) {
    return { nota: '👑 "SEÑOR DE LA GUERRA - Teme al nombre"', emoji: '👑', gif: 'rey.gif',
      comentario: '👑 SEÑOR DE LA GUERRA. Su fama PvP supera los 20B. Aunque su ratio no sea perfecto, su experiencia es abrumadoramente letal. No es rival para cualquiera.' };
  }
  
  // ============================================================
  // SECCIÓN 2: PvP LEGENDARIO (10B-20B)
  // ============================================================
  if (pvpM > 10000 && pvpM <= 20000 && ratioNum > 3.0) {
    return { nota: '🏆 "MITO DEL PVP - Intocable"', emoji: '🏆', gif: 'mito.gif',
      comentario: '🏆 MITO DEL PVP. Con más de 10B de fama PvP y un ratio excelente, este jugador está en la cima del juego. Enfrentarlo es casi imposible, sabe todas las mecánicas.' };
  }
  if (pvpM > 10000 && pvpM <= 20000 && ratioNum > 2.0) {
    return { nota: '💀 "ASESINO DE MASAS - Experiencia brutal"', emoji: '💀', gif: 'asesino.gif',
      comentario: '💀 ASESINO DE MASAS. Ha acumulado más de 10B de fama PvP. Un verdadero veterano que ha visto y sobrevivido a todo. Enfrentarlo es una locura.' };
  }
  
  // ============================================================
  // SECCIÓN 3: PvP ÉLITE (5B-10B)
  // ============================================================
  if (pvpM > 5000 && pvpM <= 10000 && ratioNum > 3.5) {
    return { nota: '⚔️ "EJECUTOR IMPLACABLE - Élite mundial"', emoji: '⚔️', gif: 'ejecutor.gif',
      comentario: '⚔️ EJECUTOR IMPLACABLE. Entre los mejores del mundo. Su ratio y experiencia lo colocan en la élite. Enfrentarlo es un honor (y una muerte segura).' };
  }
  if (pvpM > 5000 && pvpM <= 10000 && ratioNum > 2.5) {
    return { nota: '🔥 "VETERANO DE GUERRA - Temible"', emoji: '🔥', gif: 'veterano.gif',
      comentario: '🔥 VETERANO DE GUERRA. Con más de 5B de fama PvP, sabe exactamente cuándo atacar y cuándo huir. Respétalo, no es un rival cualquiera.' };
  }
  
  // ============================================================
  // SECCIÓN 4: PvP MUY ALTO (2B-5B)
  // ============================================================
  if (pvpM > 2000 && pvpM <= 5000 && ratioNum > 3.0) {
    return { nota: '💀 "ASESINO SEDIENTO - Mucha experiencia"', emoji: '💀', gif: 'sediento.gif',
      comentario: '💀 ASESINO SEDIENTO. Con miles de millones de fama PvP y buen ratio, este jugador es un depredador nato. Cuidado con él.' };
  }
  if (pvpM > 2000 && pvpM <= 5000 && ratioNum > 2.0) {
    return { nota: '⚔️ "GUERRERO EXPERTO - Sabe lo que hace"', emoji: '⚔️', gif: 'experto.gif',
      comentario: '⚔️ Sabe lo que hace. Con más de 2B de fama PvP, no es un novato. Enfrentarlo no es buena idea.' };
  }
  if (pvpM > 2000 && pvpM <= 5000 && ratioNum < 1.0) {
    return { nota: '🎯 "CARNIZA CON FAMA - Mucho morir"', emoji: '🎯', gif: 'carniza.gif',
      comentario: '🎯 Mucha experiencia en PvP (más de 2B) pero su ratio es malo. Algo falla en su estrategia. Aprovecha su debilidad.' };
  }
  
  // ============================================================
  // SECCIÓN 5: PvP ALTO (1B-2B)
  // ============================================================
  if (pvpM > 1000 && pvpM <= 2000 && pveM > 5000 && ratioNum > 2.5) {
    return { nota: '🏆 "MAESTRO DEL JUEGO - Domina todo"', emoji: '🏆', gif: 'maestro.gif',
      comentario: '🏆 Domina todo, PvE y PvP. Con más de 5B de PvE y 1B de fama PvP, es un jugador total.' };
  }
  if (pvpM > 1000 && pvpM <= 2000 && ratioNum > 2.0) {
    return { nota: '🔥 "COMBATIENTE PELIGROSO - Buen ratio"', emoji: '🔥', gif: 'peligroso.gif',
      comentario: '🔥 Combatiente peligroso. Con más de 1B de fama PvP y buen ratio, es un enemigo a respetar.' };
  }
  if (pvpM > 1000 && pvpM <= 2000 && ratioNum < 1.0) {
    return { nota: '🎯 "CARNIZA - Mucho morir"', emoji: '🎯', gif: 'carniza.gif',
      comentario: '🎯 Mucha experiencia en PvP (más de 1B) pero muere casi tanto como mata. Algo falla.' };
  }
  
  // ============================================================
  // SECCIÓN 6: PvP MEDIO-ALTO (500M-1B)
  // ============================================================
  if (pvpM > 500 && pvpM <= 1000 && pveM > 5000 && ratioNum > 2.0) {
    return { nota: '🔥 "GRANJERO LETAL - No te fíes"', emoji: '🔥', gif: 'granjero_letal.gif',
      comentario: '🔥 Granjero letal. Con más de 5B de PvE y buena fama PvP, sabe pelear además de farmear.' };
  }
  if (pvpM > 500 && pvpM <= 1000 && ratioNum > 2.0) {
    return { nota: '⚔️ "COMBATIENTE SÓLIDO - Buen oponente"', emoji: '⚔️', gif: 'combatiente.gif',
      comentario: '⚔️ Combatiente sólido. Tiene experiencia en PvP y sabe defenderse bien.' };
  }
  
  // ============================================================
  // SECCIÓN 7: PvP MEDIO (200M-500M)
  // ============================================================
  if (pvpM > 200 && pvpM <= 500 && pveM > 5000 && ratioNum > 1.8) {
    return { nota: '🌟 "GRANJERO TALENTOSO - Mata y farmea"', emoji: '🌟', gif: 'talentoso.gif',
      comentario: '🌟 El que mucho farmea también sabe pelear. Este granjero talentoso tiene buena mano para el PvP.' };
  }
  if (pvpM > 200 && pvpM <= 500 && ratioNum > 1.8) {
    return { nota: '📈 "GUERRERO EN CRECIMIENTO - Mejora cada día"', emoji: '📈', gif: 'crecimiento.gif',
      comentario: '📈 Guerrero en crecimiento. Mejora cada día. Pronto será un problema para sus enemigos.' };
  }
  if (pvpM > 200 && pvpM <= 500 && ratioNum < 0.8) {
    return { nota: '📉 "ESTANCADO - No mejora su ratio"', emoji: '📉', gif: 'estancado.gif',
      comentario: '📉 Lleva tiempo jugando pero no mejora su ratio. Necesita revisar su build y estrategia.' };
  }
  
  // ============================================================
  // SECCIÓN 8: PvP BAJO (50M-200M)
  // ============================================================
  if (pvpM > 50 && pvpM <= 200 && pveM > 5000 && ratioNum > 1.2) {
    return { nota: '🌾 "GRANJERO AVENTURERO - Prueba PvP"', emoji: '🌾', gif: 'aventurero.gif',
      comentario: '🌾 Granjero aventurero. De vez en cuando prueba PvP y no se le da mal.' };
  }
  if (pvpM > 50 && pvpM <= 200 && pveM > 2000 && ratioNum > 1.2) {
    return { nota: '📈 "APRENDIENDO A PELEAR - Subiendo nivel"', emoji: '📈', gif: 'aprendiz.gif',
      comentario: '📈 Subiendo nivel. Tiene mucho farmeo y está aprendiendo a defenderse. Su ratio es decente.' };
  }
  if (pvpM > 50 && pvpM <= 200 && ratioNum > 1.5) {
    return { nota: '🐣 "NOVATO CON TALENTO - Buen KD"', emoji: '🐣', gif: 'novato_talento.gif',
      comentario: '🐣 Novato con talento. Buen ratio para su poca experiencia. Promete, solo necesita más práctica.' };
  }
  if (pvpM > 50 && pvpM <= 200 && ratioNum < 0.8) {
    return { nota: '🐣 "NOVATO SIN PUNTERÍA - Le cuesta matar"', emoji: '🐣', gif: 'novato.gif',
      comentario: '🐣 Le cuesta matar pero no para de intentarlo. Sigue practicando, la puntería llega con la experiencia.' };
  }
  
  // ============================================================
  // SECCIÓN 9: PvP NULO (<50M) - GRANJEROS
  // ============================================================
  if (pvpM < 50 && pveM > 10000) {
    return { nota: '🐄 "SUPER GRANJERO - Vive del PvE"', emoji: '🐄', gif: 'super_granjero.gif',
      comentario: '🐄 SUPER GRANJERO. Más de 10B en PvE, cero PvP. Vive en paz dedicado a la recolección y crafteo.' };
  }
  if (pvpM < 50 && pveM > 5000) {
    return { nota: '🐄 "REY GRANJERO - Experto en PvE"', emoji: '🐄', gif: 'rey_granjero.gif',
      comentario: '🐄 Rey granjero. Vive del PvE, no sabe pelear. Es un farmeador profesional que evita el combate.' };
  }
  if (pvpM < 50 && pveM > 2000 && pveM <= 5000) {
    return { nota: '🌾 "GRANJERO EXPERTO - Mucho farmeo"', emoji: '🌾', gif: 'experto_granjero.gif',
      comentario: '🌾 Granjero experto. Mucho farmeo, cero PvP. Vive en paz dedicado a la recolección.' };
  }
  if (pvpM < 50 && pveM > 1000 && pveM <= 2000 && ratioNum > 1.2) {
    return { nota: '🐣 "GRANJERO CON SUERTE - Buen KD en PvP"', emoji: '🐣', gif: 'suerte.gif',
      comentario: '🐣 Granjero con suerte. Poca experiencia en PvP pero cuando pelea, lo hace bien. Podría tener potencial.' };
  }
  if (pvpM < 50 && pveM < 1000 && ratioNum > 1.5) {
    return { nota: '🥚 "NOVATO TOTAL - Recién empieza"', emoji: '🥚', gif: 'novato_total.gif',
      comentario: '🥚 Novato total. Recién llegado a Albion. Bienvenido! Tómate tu tiempo para aprender.' };
  }
  if (pvpM < 50 && pveM < 1000 && ratioNum < 1.0) {
    return { nota: '🥚 "RECIÉN LLEGADO - Aún aprendiendo"', emoji: '🥚', gif: 'recien_llegado.gif',
      comentario: '🥚 Recién llegado a Albion. Aún está aprendiendo el juego. Dale tiempo para crecer.' };
  }
  
  // ============================================================
  // NOTAS POR DEFECTO (basadas solo en ratio)
  // ============================================================
  if (ratioNum >= 5) return { nota: '🏆 "DIOS DEL PVP - Intocable"', emoji: '🏆', gif: 'dios_ratio.gif',
    comentario: '🏆 El pináculo del PvP. Mata 5 veces más de lo que muere. No hay escapatoria.' };
  if (ratioNum >= 4) return { nota: '💀 "PELIGROSO - No pelees solo"', emoji: '💀', gif: 'peligroso_ratio.gif',
    comentario: '💀 Ratio brutal. Si estás solo, huye. Si vas en grupo, ten cuidado.' };
  if (ratioNum >= 3) return { nota: '🔥 "MUY BUENO - Respétalo"', emoji: '🔥', gif: 'muybueno.gif',
    comentario: '🔥 Jugador muy experimentado. Sabe lo que hace. No es un rival fácil.' };
  if (ratioNum >= 2) return { nota: '✅ "BUENO - Buen oponente"', emoji: '✅', gif: 'bueno.gif',
    comentario: '✅ Mata el doble de lo que muere. Un oponente sólido y respetable.' };
  if (ratioNum >= 1.5) return { nota: '👍 "NORMAL-ALTO - Va por buen camino"', emoji: '👍', gif: 'normal_alto.gif',
    comentario: '👍 Mata más de lo que muere. Va por buen camino, sigue así.' };
  if (ratioNum >= 1) return { nota: '📊 "NORMAL - Un jugador más"', emoji: '📊', gif: 'normal.gif',
    comentario: '📊 Mata tanto como muere. Un jugador promedio sin más.' };
  if (ratioNum >= 0.8) return { nota: '📉 "MALO - Necesitas mejorar"', emoji: '📉', gif: 'malo.gif',
    comentario: '📉 Muertes más que kills. Revisa tu build y estrategia de combate.' };
  if (ratioNum < 0.8 && killFame > 100000000) return { nota: '🎯 "CARNIZA - Matable fácil"', emoji: '🎯', gif: 'carniza_ratio.gif',
    comentario: '🎯 Mucho morir para tanto matar. Aprovecha su debilidad.' };
  
  return { nota: '📊 "SIN DATOS SUFICIENTES"', emoji: '📊', gif: 'sin_datos.gif',
    comentario: '📊 No hay suficientes datos para evaluar este perfil correctamente.' };
}

module.exports = { getNotaPersonalizada };