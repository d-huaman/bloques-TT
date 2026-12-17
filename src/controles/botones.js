// Botones táctiles. Funcionan con varios dedos a la vez (pointer events).
window.B = window.B || {};
B.controles = B.controles || {};

B.controles.botones = (function () {
  const activos = new Map(); // pointerId → función para detener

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

  return { conectar };
})();
