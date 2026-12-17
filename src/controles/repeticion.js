// Repetición al mantener presionado (la usan botones y teclado).
window.B = window.B || {};
B.controles = B.controles || {};

B.controles.repeticion = (function () {
  // Intervalo de repetición por acción. Las acciones que no están aquí no se repiten.
  function intervaloDe(accion) {
    const c = B.config.controles;
    if (accion === "moverIzquierda" || accion === "moverDerecha") return c.intervaloRepeticion;
    if (accion === "bajar") return c.intervaloBajada;
    return null;
  }

  // Ejecuta la acción una vez y, si es repetible, la repite mientras siga presionada.
  // Devuelve una función para detener la repetición.
  function iniciar(accion, ejecutar) {
    ejecutar(accion);
    const intervalo = intervaloDe(accion);
    if (!intervalo) return () => {};
    let repetidor = null;
    const espera = setTimeout(() => {
      repetidor = setInterval(() => ejecutar(accion), intervalo);
    }, B.config.controles.retardoRepeticion);
    return () => { clearTimeout(espera); clearInterval(repetidor); };
  }

  return { iniciar };
})();
