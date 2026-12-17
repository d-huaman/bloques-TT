// Modo contrarreloj: duración fija (3 o 5 min), velocidad constante, cuenta regresiva.
// Termina al acabarse el tiempo o al llenarse el tablero; en ambos casos el puntaje cuenta.
// Lógica pura: no usa pantalla.
window.B = window.B || {};
B.modos = B.modos || {};

B.modos.contrarreloj = {
  id: "contrarreloj",

  nombre: (e) => "Contrarreloj " + e.duracion + " min",

  // Un ranking independiente por duración.
  rankings: () => B.config.contrarreloj.duraciones.map((minutos) => (
    { duracion: minutos, titulo: "Contrarreloj", subtitulo: minutos + " min" }
  )),

  // duracion: minutos elegidos (uno de B.config.contrarreloj.duraciones).
  iniciar(e, duracion) {
    e.nivel = 1; // el nivel no sube: multiplica siempre por 1
    e.duracion = duracion;
    e.tiempoRestante = duracion * 60 * 1000;
  },

  // Descuenta el tiempo (la pausa no cuenta: no se llama en pausa).
  avanzar(e, ms) {
    e.tiempoRestante = Math.max(0, e.tiempoRestante - ms);
    if (e.tiempoRestante === 0) {
      e.terminado = true;
      e.motivoFin = "tiempo";
    }
  },

  // Velocidad constante: la del nivel 1.
  intervalo() {
    return B.config.velocidadInicial;
  },
};
