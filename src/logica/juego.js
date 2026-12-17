// Estado de la partida, acciones del jugador y gravedad. Lógica pura: no dibuja nada.
window.B = window.B || {};

B.juego = (function () {
  const T = B.tablero, P = B.piezas;

  // Desplazamientos que se prueban al girar si la pieza choca (columna, fila).
  const AJUSTES_GIRO = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0]];

  let e; // estado actual

  function nueva() {
    const { columnas, filas } = B.config.tablero;
    const siguienteDeBolsa = P.crearBolsa();
    e = {
      grilla: T.crear(columnas, filas),
      bolsa: siguienteDeBolsa,
      pieza: null,
      siguiente: siguienteDeBolsa(),
      puntos: 0,
      lineas: 0,
      nivel: 1,
      terminado: false,
      acumulado: 0, // ms acumulados para la gravedad
    };
    sacarPieza();
    return e;
  }

  function sacarPieza() {
    e.pieza = P.crear(e.siguiente, B.config.tablero.columnas);
    e.siguiente = e.bolsa();
    if (!T.cabe(e.grilla, e.pieza.forma, e.pieza.x, e.pieza.y)) e.terminado = true;
  }

  function intentarMover(dx, dy) {
    const p = e.pieza;
    if (T.cabe(e.grilla, p.forma, p.x + dx, p.y + dy)) {
      p.x += dx; p.y += dy;
      return true;
    }
    return false;
  }

  function fijarPieza() {
    if (!T.fijar(e.grilla, e.pieza)) { e.terminado = true; return; }
    const borradas = T.borrarLineas(e.grilla);
    if (borradas) {
      e.lineas += borradas;
      e.puntos += B.puntaje.porLineas(borradas, e.nivel);
    }
    e.acumulado = 0;
    sacarPieza();
  }

  // Acciones del jugador. Todas ignoran la orden si la partida terminó.
  const acciones = {
    moverIzquierda() { intentarMover(-1, 0); },
    moverDerecha() { intentarMover(1, 0); },
    girar() {
      const p = e.pieza;
      const forma = p.tipo === "O" ? p.forma : P.girarMatriz(p.forma);
      for (const [dx, dy] of AJUSTES_GIRO) {
        if (T.cabe(e.grilla, forma, p.x + dx, p.y + dy)) {
          p.forma = forma; p.x += dx; p.y += dy;
          return;
        }
      }
    },
    bajar() {
      if (intentarMover(0, 1)) {
        e.puntos += B.puntaje.porBajadaSuave(1);
        e.acumulado = 0;
      } else {
        fijarPieza();
      }
    },
    caidaInstantanea() {
      let filas = 0;
      while (intentarMover(0, 1)) filas++;
      e.puntos += B.puntaje.porCaidaInstantanea(filas);
      fijarPieza();
    },
  };

  function ejecutar(nombre) {
    if (!e || e.terminado || !acciones[nombre]) return;
    acciones[nombre]();
  }

  // Milisegundos por fila según el nivel actual.
  function intervaloGravedad() {
    return B.config.velocidadInicial;
  }

  // Avanza el tiempo del juego (gravedad).
  function actualizar(ms) {
    if (!e || e.terminado) return;
    e.acumulado += ms;
    const intervalo = intervaloGravedad();
    while (e.acumulado >= intervalo && !e.terminado) {
      e.acumulado -= intervalo;
      if (!intentarMover(0, 1)) fijarPieza();
    }
  }

  return { nueva, ejecutar, actualizar, estado: () => e };
})();
