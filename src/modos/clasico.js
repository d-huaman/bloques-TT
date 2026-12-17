// Modo clásico: sin límite de tiempo; la velocidad sube con el tiempo de juego.
// Un modo define cómo empieza la partida, cómo avanza el tiempo y qué tan rápido cae la pieza.
// Lógica pura: no usa pantalla.
window.B = window.B || {};
B.modos = B.modos || {};

B.modos.clasico = {
  id: "clasico",

  nombre: () => "Clásico",

  // Rankings que tiene este modo (uno por duración; el clásico no tiene duración).
  rankings: () => [{ duracion: null, titulo: "Clásico", subtitulo: "" }],

  iniciar(e) {
    e.nivel = 1;
    e.tiempoRestante = null; // sin cuenta regresiva
  },

  // Sube 1 nivel cada `segundosPorNivel` de juego (la pausa no cuenta: no se llama en pausa).
  avanzar(e) {
    e.nivel = 1 + Math.floor(e.tiempoJuego / (B.config.clasico.segundosPorNivel * 1000));
  },

  // Milisegundos por fila: cada nivel multiplica por `factorVelocidad`, con un mínimo.
  intervalo(e) {
    const c = B.config.clasico;
    return Math.max(c.velocidadMinima, B.config.velocidadInicial * Math.pow(c.factorVelocidad, e.nivel - 1));
  },
};
