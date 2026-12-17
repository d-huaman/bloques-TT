// Dibujo en canvas del tablero y de la vista previa de la siguiente pieza.
// No conoce colores: se los pide al tema.
window.B = window.B || {};

B.dibujo = (function () {
  let cvTablero, ctxT, cvSig, ctxS;
  let celda = 20;      // tamaño de celda del tablero en px
  let celdaSig = 14;   // tamaño de celda de la vista previa
  const dpr = () => window.devicePixelRatio || 1;

  // Celda estilo LCD: cuadro con contorno y un punto al centro.
  function celdaLCD(ctx, x, y, s, color, opacidad = 1) {
    const grosor = Math.max(1.5, s * 0.09);
    const margen = grosor / 2 + s * 0.06;
    ctx.globalAlpha = opacidad;
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = grosor;
    ctx.strokeRect(x + margen, y + margen, s - 2 * margen, s - 2 * margen);
    const punto = s * 0.3;
    ctx.fillRect(x + (s - punto) / 2, y + (s - punto) / 2, punto, punto);
    ctx.globalAlpha = 1;
  }

  function preparar(canvasTablero, canvasSiguiente) {
    cvTablero = canvasTablero; ctxT = cvTablero.getContext("2d");
    cvSig = canvasSiguiente; ctxS = cvSig.getContext("2d");
  }

  function dimensionar(cv, ctx, ancho, alto) {
    const d = dpr();
    cv.width = Math.round(ancho * d);
    cv.height = Math.round(alto * d);
    cv.style.width = ancho + "px";
    cv.style.height = alto + "px";
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }

  // Ajusta el tamaño de celda para que el tablero quepa en el espacio disponible.
  function ajustarTamano(anchoDisponible, altoDisponible) {
    const { columnas, filas } = B.config.tablero;
    celda = Math.max(8, Math.floor(Math.min(anchoDisponible / columnas, altoDisponible / filas)));
    dimensionar(cvTablero, ctxT, celda * columnas, celda * filas);
    celdaSig = Math.max(6, Math.floor(celda * 0.62));
    dimensionar(cvSig, ctxS, celdaSig * 4, celdaSig * 4);
    return celda;
  }

  function dibujarTablero(estado, tema) {
    const { columnas, filas } = B.config.tablero;
    ctxT.fillStyle = tema.colores.fondoTablero;
    ctxT.fillRect(0, 0, columnas * celda, filas * celda);

    estado.grilla.forEach((fila, y) => fila.forEach((v, x) => {
      if (v) tema.dibujarCelda(ctxT, x * celda, y * celda, celda, "bloque");
    }));

    const p = estado.pieza;
    if (p && estado.fantasma) {
      // Pieza fantasma: donde caería. Se dibuja antes que la pieza real, que queda encima.
      const yFantasma = B.tablero.filaDeCaida(estado.grilla, p.forma, p.x, p.y);
      if (yFantasma !== p.y) {
        p.forma.forEach((fila, fy) => fila.forEach((v, fx) => {
          const y = yFantasma + fy;
          if (v && y >= 0) tema.dibujarCelda(ctxT, (p.x + fx) * celda, y * celda, celda, "fantasma");
        }));
      }
    }
    if (p) {
      p.forma.forEach((fila, fy) => fila.forEach((v, fx) => {
        const y = p.y + fy;
        if (v && y >= 0) tema.dibujarCelda(ctxT, (p.x + fx) * celda, y * celda, celda, "bloque");
      }));
    }
  }

  // Vista previa en una cuadrícula de 4×4 con celdas apagadas, como en una consola LCD.
  function dibujarSiguiente(tipo, tema) {
    const s = celdaSig;
    ctxS.clearRect(0, 0, s * 4, s * 4);
    const forma = B.piezas.FORMAS[tipo];
    // Recorta filas y columnas vacías para centrar la pieza.
    const celdas = [];
    forma.forEach((f, y) => f.forEach((v, x) => v && celdas.push([x, y])));
    const minX = Math.min(...celdas.map((c) => c[0])), maxX = Math.max(...celdas.map((c) => c[0]));
    const minY = Math.min(...celdas.map((c) => c[1])), maxY = Math.max(...celdas.map((c) => c[1]));
    const dx = Math.floor((4 - (maxX - minX + 1)) / 2) - minX;
    const dy = Math.floor((4 - (maxY - minY + 1)) / 2) - minY;
    const ocupada = new Set(celdas.map(([x, y]) => (x + dx) + "," + (y + dy)));
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        tema.dibujarCelda(ctxS, x * s, y * s, s, ocupada.has(x + "," + y) ? "bloque" : "apagada");
      }
    }
  }

  function dibujar(estado, tema) {
    dibujarTablero(estado, tema);
    dibujarSiguiente(estado.siguiente, tema);
  }

  return { celdaLCD, preparar, ajustarTamano, dibujar };
})();
