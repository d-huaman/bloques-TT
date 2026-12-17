// Conecta lógica, interfaz y controles, y corre el bucle del juego.
window.B = window.B || {};

(function () {
  const tema = B.temas[B.config.tema] || B.temas.azul;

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

  function reiniciar() {
    B.juego.nueva();
  }

  // --- Inicio ---
  aplicarTema(tema);
  B.dibujo.preparar(document.getElementById("tablero"), document.getElementById("siguiente"));
  B.panel.preparar();
  ajustar();
  window.addEventListener("resize", ajustar);

  B.controles.botones.conectar(document.getElementById("controles"), ejecutar);
  B.controles.teclado.conectar(ejecutar, reiniciar);
  document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

  // Extras / easter eggs: una línea por extra, por ejemplo:
  // B.extras.nombreDelExtra.iniciar();

  B.juego.nueva();

  // --- Bucle del juego ---
  let anterior = performance.now();
  function cuadro(ahora) {
    const ms = Math.min(ahora - anterior, 100); // evita saltos grandes si la pestaña se pausó
    anterior = ahora;
    B.juego.actualizar(ms);
    const estado = B.juego.estado();
    B.dibujo.dibujar(estado, tema);
    B.panel.actualizar(estado);
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(cuadro);
})();
