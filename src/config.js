// Valores ajustables del juego. Único lugar para cambiar velocidades, puntaje y controles.
window.B = window.B || {};

B.config = {
  tema: "azul", // "azul" | "gris" (archivos en src/temas/)

  tablero: { columnas: 10, filas: 20 },

  // Milisegundos que tarda la pieza en bajar una fila (nivel 1).
  velocidadInicial: 800,

  // Pieza fantasma (muestra dónde caerá). Valor inicial; se cambia desde el panel.
  fantasma: true,

  // Al tocar fondo la pieza espera un poco antes de fijarse, para poder deslizarla.
  retardoFijado: 500,   // ms
  maxReinicios: 15,     // veces que mover o girar reinicia la espera (por pieza)

  // Modo clásico: la velocidad sube con el tiempo de juego (sin contar la pausa).
  clasico: {
    segundosPorNivel: 60,  // sube 1 nivel cada tantos segundos
    factorVelocidad: 0.85, // cada nivel: intervalo de caída × este factor
    velocidadMinima: 80,   // ms por fila; no baja de aquí
  },

  // Solo se puntúa por líneas completadas.
  puntaje: {
    lineas: { 1: 100, 2: 400, 3: 700, 4: 1400 }, // se multiplica por el nivel
    bajadaSuavePorFila: 0,
    caidaInstantaneaPorFila: 0,
  },

  // Rankings guardados en el celular (localStorage), solo puntajes.
  // La clave completa es prefijoClave + modo [+ "." + duración]; ver almacenamiento/ranking.js.
  ranking: {
    puestos: 10,
    prefijoClave: "bloques.ranking.",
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
