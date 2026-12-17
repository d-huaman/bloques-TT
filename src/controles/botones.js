// Botones táctiles. Funcionan con varios dedos a la vez (pointer events).
window.B = window.B || {};
B.controles = B.controles || {};

B.controles.botones = (function () {
  const activos = new Map(); // pointerId → función para detener
  let enEdicion = null;      // si hay función, los toques no juegan: se le entrega el botón tocado

  // Modo edición (distribución.js): pasa una función para recibir los toques, o null para volver a jugar.
  function alTocarEnEdicion(funcion) { enEdicion = funcion; }

  function soltar(evento, boton) {
    const detener = activos.get(evento.pointerId);
    if (detener) { detener(); activos.delete(evento.pointerId); }
    boton.classList.remove("presionado");
  }

  // contenedor: elemento con botones que tienen data-control="izquierda|derecha|girar|bajar|caer"
  function conectar(contenedor, ejecutar) {
    contenedor.querySelectorAll("[data-control]").forEach((boton) => {
      const control = boton.dataset.control;
      boton.innerHTML = B.iconos[control] || "";

      boton.addEventListener("pointerdown", (evento) => {
        evento.preventDefault();
        if (enEdicion) { enEdicion(control); return; }
        boton.setPointerCapture(evento.pointerId);
        boton.classList.add("presionado");
        const accion = B.config.controles.botones[control];
        activos.set(evento.pointerId, B.controles.repeticion.iniciar(accion, ejecutar));
      });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((tipo) =>
        boton.addEventListener(tipo, (evento) => soltar(evento, boton))
      );
      boton.addEventListener("contextmenu", (evento) => evento.preventDefault());
    });
  }

  return { conectar, alTocarEnEdicion };
})();
