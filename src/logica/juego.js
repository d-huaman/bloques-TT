// Estado de la partida, acciones del jugador y gravedad. Lógica pura: no dibuja nada.
window.B = window.B || {};

B.juego = (function () {
  const T = B.tablero, P = B.piezas;

  // Desplazamientos que se prueban al girar si la pieza choca (columna, fila).
  const AJUSTES_GIRO = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0]];

  let e; // estado actual
  let fantasma = B.config.fantasma; // se conserva al reiniciar la partida

  function nueva() {
    const { columnas, filas } = B.config.tablero;
    const siguienteDeBolsa = P.crearBolsa();
    e = {
      modo: "clasico",   // clave del ranking (etapa 3: también contrarreloj)
      duracion: null,    // minutos, solo en contrarreloj
      grilla: T.crear(columnas, filas),
      bolsa: siguienteDeBolsa,
      pieza: null,
      siguiente: siguienteDeBolsa(),
      puntos: 0,
      lineas: 0,
      nivel: 1,
      terminado: false,
      pausado: false,
      fantasma,
      acumulado: 0,      // ms acumulados para la gravedad
      tiempoJuego: 0,    // ms jugados (sin contar la pausa)
      tiempoSuelo: 0,    // ms que la pieza lleva apoyada antes de fijarse
      reinicios: 0,      // veces que se reinició la espera con esta pieza
    };
    sacarPieza();
    return e;
  }

  function sacarPieza() {
    e.pieza = P.crear(e.siguiente, B.config.tablero.columnas);
    e.siguiente = e.bolsa();
    e.tiempoSuelo = 0;
    e.reinicios = 0;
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

  // ¿La pieza está apoyada (no puede bajar más)?
  function enSuelo() {
    const p = e.pieza;
    return !T.cabe(e.grilla, p.forma, p.x, p.y + 1);
  }

  // Tras mover o girar con éxito: si sigue apoyada, reinicia la espera de fijado
  // (hasta maxReinicios veces por pieza).
  function tras() {
    if (enSuelo() && e.reinicios < B.config.maxReinicios) {
      e.reinicios++;
      e.tiempoSuelo = 0;
    }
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

  // Acciones del jugador. Todas se ignoran si la partida terminó o está en pausa.
  const acciones = {
    moverIzquierda() { if (intentarMover(-1, 0)) tras(); },
    moverDerecha() { if (intentarMover(1, 0)) tras(); },
    girar() {
      const p = e.pieza;
      const forma = p.tipo === "O" ? p.forma : P.girarMatriz(p.forma);
      for (const [dx, dy] of AJUSTES_GIRO) {
        if (T.cabe(e.grilla, forma, p.x + dx, p.y + dy)) {
          p.forma = forma; p.x += dx; p.y += dy;
          tras();
          return;
        }
      }
    },
    // Bajar una fila. Con la pieza apoyada no hace nada: se fija sola tras el retardo
    // (así mantener presionado no impide deslizarla). Para fijar al instante: caída instantánea.
    bajar() {
      if (intentarMover(0, 1)) {
        e.puntos += B.puntaje.porBajadaSuave(1);
        e.acumulado = 0;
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
    if (!e || e.terminado || e.pausado || !acciones[nombre]) return;
    acciones[nombre]();
  }

  // --- Pausa y opciones ---
  function pausar() { if (e && !e.terminado) e.pausado = true; }
  function continuar() { if (e) e.pausado = false; }
  function alternarPausa() { if (e && e.pausado) continuar(); else pausar(); }
  function alternarFantasma() {
    fantasma = !fantasma;
    if (e) e.fantasma = fantasma;
  }

  // Nivel según el tiempo jugado (modo clásico).
  function nivelPorTiempo() {
    return 1 + Math.floor(e.tiempoJuego / (B.config.clasico.segundosPorNivel * 1000));
  }

  // Milisegundos por fila según el nivel actual: cada nivel multiplica por factorVelocidad.
  function intervaloGravedad() {
    const c = B.config.clasico;
    return Math.max(c.velocidadMinima, B.config.velocidadInicial * Math.pow(c.factorVelocidad, e.nivel - 1));
  }

  // Avanza el tiempo del juego (nivel, gravedad y retardo de fijado).
  function actualizar(ms) {
    if (!e || e.terminado || e.pausado) return;
    e.tiempoJuego += ms;
    e.nivel = nivelPorTiempo();

    // Apoyada: espera el retardo (se reinicia al moverla o girarla) y se fija.
    if (enSuelo()) {
      e.acumulado = 0;
      e.tiempoSuelo += ms;
      if (e.tiempoSuelo >= B.config.retardoFijado) fijarPieza();
      return;
    }

    e.tiempoSuelo = 0;
    e.acumulado += ms;
    const intervalo = intervaloGravedad();
    while (e.acumulado >= intervalo && !e.terminado) {
      e.acumulado -= intervalo;
      if (!intentarMover(0, 1)) { e.acumulado = 0; break; }
    }
  }

  return {
    nueva, ejecutar, actualizar, estado: () => e,
    pausar, continuar, alternarPausa, alternarFantasma,
  };
})();
