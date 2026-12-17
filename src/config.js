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

  // Modo contrarreloj: velocidad constante (la del nivel 1) y cuenta regresiva.
  contrarreloj: {
    duraciones: [3, 5], // minutos que se pueden elegir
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

  // Ajustes que se recuerdan en el celular (tema, fantasma, distribución de botones).
  ajustes: {
    prefijoClave: "bloques.ajustes.",
  },

  controles: {
    // Lugar de cada botón en la cuadrícula de controles: [columna, fila]. Es la distribución
    // por defecto; el jugador puede intercambiar botones desde el menú ("Botones").
    posiciones: {
      caer: [4, 1],      // ↓ separado, arriba a la derecha
      izquierda: [1, 2],
      derecha: [2, 2],
      girar: [3, 2],
      bajar: [4, 2],     // ⌄⌄
    },
    retardoRepeticion: 170,   // ms antes de empezar a repetir al mantener presionado
    intervaloRepeticion: 50,  // ms entre repeticiones (mover)
    intervaloBajada: 40,      // ms entre repeticiones (bajar)
    // Acción de cada botón. Para intercambiar botones, cambia solo esta lista.
    // Los nombres son los de los íconos: "bajar" = doble chevrón ⌄⌄, "caer" = flecha ↓ (separada).
    botones: {
      izquierda: "moverIzquierda",
      derecha: "moverDerecha",
      girar: "girar",
      bajar: "caidaInstantanea", // ⌄⌄ caída instantánea
      caer: "bajar",             // ↓ bajar una fila (repite al mantener presionado)
    },
  },
};
