// Cálculo de puntos. Los valores vienen de B.config.puntaje.
window.B = window.B || {};

B.puntaje = {
  porLineas(cantidad, nivel) {
    return (B.config.puntaje.lineas[cantidad] || 0) * nivel;
  },
  porBajadaSuave(filas) {
    return filas * B.config.puntaje.bajadaSuavePorFila;
  },
  porCaidaInstantanea(filas) {
    return filas * B.config.puntaje.caidaInstantaneaPorFila;
  },
};
