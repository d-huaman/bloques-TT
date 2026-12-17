// Íconos de los botones (SVG). Usan "currentColor", así toman el color del tema.
window.B = window.B || {};

B.iconos = (function () {
  const svg = (contenido) =>
    `<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${contenido}</svg>`;
  const trazo = 'fill="none" stroke="currentColor" stroke-linejoin="miter" stroke-linecap="butt"';

  return {
    // Chevrón izquierdo
    izquierda: svg(`<polyline points="30,8 14,24 30,40" ${trazo} stroke-width="8"/>`),
    // Chevrón derecho
    derecha: svg(`<polyline points="18,8 34,24 18,40" ${trazo} stroke-width="8"/>`),
    // Flecha circular en sentido horario
    girar: svg(
      `<path d="M36.2 20.6 A13 13 0 1 1 19.55 12.78" ${trazo} stroke-width="7"/>` +
      `<polygon points="28,9.7 17.2,6.2 21.9,19.4" fill="currentColor"/>`
    ),
    // Doble chevrón hacia abajo (hoy: caída instantánea; la acción se define en config.js)
    bajar: svg(
      `<polyline points="11,9 24,21 37,9" ${trazo} stroke-width="6.5"/>` +
      `<polyline points="11,24 24,36 37,24" ${trazo} stroke-width="6.5"/>`
    ),
    // Flecha hacia abajo (hoy: bajar una fila; la acción se define en config.js)
    caer: svg(
      `<rect x="19" y="5" width="10" height="19" fill="currentColor"/>` +
      `<polygon points="8,22 40,22 24,42" fill="currentColor"/>`
    ),
  };
})();
