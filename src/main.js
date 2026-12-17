// Conecta lógica, interfaz y controles, y corre el bucle del juego.
window.B = window.B || {};

(function () {
  let claveTema = B.ajustes.leer("tema", B.config.tema);
  if (!B.temas[claveTema]) claveTema = B.temas[B.config.tema] ? B.config.tema : "azul";
  let tema = B.temas[claveTema];

  // Pasa los colores del tema a variables CSS (los usan panel, botones y capas).
  function aplicarTema(t) {
    const raiz = document.documentElement.style;
    const c = t.colores;
    raiz.setProperty("--fondo", c.fondo);
    raiz.setProperty("--fondo-tablero", c.fondoTablero);
    raiz.setProperty("--borde", c.borde);
    raiz.setProperty("--tinta", c.tinta);
    raiz.setProperty("--texto", c.texto);
    raiz.setProperty("--texto-tenue", c.textoTenue);
    raiz.setProperty("--barra", c.barra);
    // Barra del sistema del navegador del mismo color que el fondo.
    document.querySelector('meta[name="theme-color"]').setAttribute("content", c.fondo);
  }

  // Elige un tema (desde el menú), lo aplica y lo recuerda.
  function elegirTema(clave) {
    claveTema = clave;
    tema = B.temas[clave];
    aplicarTema(tema);
    B.ajustes.guardar("tema", clave);
  }

  // Calcula el espacio libre y ajusta el tamaño del tablero.
  function ajustar() {
    const zona = document.getElementById("zona-juego");
    const ancho = zona.clientWidth - 24;      // padding lateral
    const alto = zona.clientHeight - 12 - 2;  // padding superior + bordes
    // El panel mide 4.2 celdas de ancho: el ancho total es 10 + 4.2 celdas.
    const columnasTotales = B.config.tablero.columnas + 4.2;
    const anchoTablero = (ancho / columnasTotales) * B.config.tablero.columnas;
    const celda = B.dibujo.ajustarTamano(anchoTablero, alto);
    document.documentElement.style.setProperty("--celda", celda + "px");
  }

  const ejecutar = (accion) => B.juego.ejecutar(accion);

  let ranking = null; // resultado del ranking al terminar la partida (null mientras se juega)

  // Empieza una partida del modo elegido y cierra el menú.
  function iniciar(modo, duracion) {
    ranking = null;
    B.juego.nueva(modo, duracion);
    B.menu.ocultar();
  }

  // Reinicia la partida actual con el mismo modo y duración.
  function reiniciar() {
    const e = B.juego.estado();
    iniciar(e.modo, e.duracion);
  }

  // Conecta un botón de la interfaz por su id.
  function alPulsar(id, accion) {
    document.getElementById(id).addEventListener("click", accion);
  }

  // --- Inicio ---
  aplicarTema(tema);
  B.dibujo.preparar(document.getElementById("tablero"), document.getElementById("siguiente"));
  B.panel.preparar();
  ajustar();
  window.addEventListener("resize", ajustar);

  const controles = document.getElementById("controles");
  B.controles.distribucion.conectar(controles);
  B.controles.botones.conectar(controles, ejecutar);
  B.controles.teclado.conectar(ejecutar, reiniciar, B.juego.alternarPausa, () => !B.menu.abierto());

  B.menu.preparar({
    iniciar,
    pausar: B.juego.pausar,
    elegirTema,
    temaActual: () => claveTema,
    editarBotones: (activar) => (activar ? B.controles.distribucion.empezarEdicion() : B.controles.distribucion.terminarEdicion()),
    restablecerBotones: B.controles.distribucion.restablecer,
  });

  alPulsar("btn-reiniciar", reiniciar);
  alPulsar("btn-reiniciar-pausa", reiniciar);
  alPulsar("btn-continuar", B.juego.continuar);
  alPulsar("btn-pausa", B.juego.pausar);
  alPulsar("btn-fantasma", () => B.ajustes.guardar("fantasma", B.juego.alternarFantasma()));
  alPulsar("btn-menu-pausa", () => B.menu.mostrar("confirmar")); // pide confirmar antes de abandonar
  alPulsar("btn-menu-fin", () => B.menu.mostrar("principal"));

  // Tras pulsar un botón se le quita el foco: así Espacio o Enter no lo vuelven a activar.
  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (boton) boton.blur();
  });

  // Pausa automática al pasar la app a segundo plano.
  document.addEventListener("visibilitychange", () => { if (document.hidden) B.juego.pausar(); });

  // Extras / easter eggs: una línea por extra, por ejemplo:
  // B.extras.nombreDelExtra.iniciar();

  // La app abre en el menú; la partida de fondo queda en pausa hasta elegir un modo.
  B.juego.ponerFantasma(B.ajustes.leer("fantasma", B.config.fantasma));
  B.juego.nueva();
  B.menu.mostrar("principal");

  // --- Bucle del juego ---
  let anterior = performance.now();
  function cuadro(ahora) {
    const ms = Math.min(ahora - anterior, 100); // evita saltos grandes si la pestaña se pausó
    anterior = ahora;
    B.juego.actualizar(ms);
    const estado = B.juego.estado();
    // Al terminar, el puntaje se registra una sola vez en el ranking del modo y la duración.
    if (estado.terminado && !ranking) ranking = B.ranking.agregar(estado.modo, estado.puntos, estado.duracion);
    B.dibujo.dibujar(estado, tema);
    B.panel.actualizar(estado, ranking);
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
})();
