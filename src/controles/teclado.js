// Teclado, para probar en la PC.
window.B = window.B || {};
B.controles = B.controles || {};

B.controles.teclado = (function () {
  const TECLAS = {
    ArrowLeft: "moverIzquierda",
    ArrowRight: "moverDerecha",
    ArrowUp: "girar",
    KeyX: "girar",
    ArrowDown: "bajar",
    Space: "caidaInstantanea",
  };
  const presionadas = new Map(); // código de tecla → función para detener

  // activo(): devuelve false mientras hay un menú abierto (el teclado no hace nada).
  function conectar(ejecutar, reiniciar, pausar, activo) {
    window.addEventListener("keydown", (evento) => {
      if (!activo()) return;
      if (evento.code === "Enter") { reiniciar(); return; }
      if (evento.code === "KeyP" || evento.code === "Escape") {
        if (!evento.repeat) pausar();
        return;
      }
      const accion = TECLAS[evento.code];
      if (!accion) return;
      evento.preventDefault();
      if (evento.repeat || presionadas.has(evento.code)) return; // la repetición la maneja el juego
      presionadas.set(evento.code, B.controles.repeticion.iniciar(accion, ejecutar));
    });
    window.addEventListener("keyup", (evento) => {
      const detener = presionadas.get(evento.code);
      if (detener) { detener(); presionadas.delete(evento.code); }
    });
    window.addEventListener("blur", () => {
      presionadas.forEach((detener) => detener());
      presionadas.clear();
    });
  }

  return { conectar };
})();
