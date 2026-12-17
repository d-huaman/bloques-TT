// Valores ajustables del juego. Único lugar para cambiar velocidades, puntaje y controles.
window.B = window.B || {};

B.config = {
  tema: "azul", // "azul" | "gris" (archivos en src/temas/)

  tablero: { columnas: 10, filas: 20 },

  // Milisegundos que tarda la pieza en bajar una fila (nivel 1).
  velocidadInicial: 800,

  puntaje: {
    lineas: { 1: 100, 2: 400, 3: 700, 4: 1400 }, // se multiplica por el nivel
    bajadaSuavePorFila: 1,
    caidaInstantaneaPorFila: 2,
  },

  controles: {
    retardoRepeticion: 170,   // ms antes de empezar a repetir al mantener presionado
    intervaloRepeticion: 50,  // ms entre repeticiones (mover)
    intervaloBajada: 40,      // ms entre repeticiones (bajar)
    // Acción de cada botón. Para intercambiar botones, cambia solo esta lista.
    botones: {
      izquierda: "moverIzquierda",
      derecha: "moverDerecha",
      girar: "girar",
      bajar: "bajar",
      caer: "caidaInstantanea",
    },
  },
};
