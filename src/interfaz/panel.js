// Panel lateral (puntos, líneas) y capa de fin de partida.
window.B = window.B || {};

B.panel = (function () {
  let el = {};
  let ultimo = {};

  function preparar() {
    el = {
      puntos: document.getElementById("valor-puntos"),
      lineas: document.getElementById("valor-lineas"),
      capaFin: document.getElementById("capa-fin"),
      finPuntos: document.getElementById("fin-puntos"),
    };
    ultimo = {};
  }

  // Solo toca el HTML cuando un valor cambia.
  function poner(clave, valor) {
    if (ultimo[clave] === valor) return;
    ultimo[clave] = valor;
    el[clave].textContent = valor;
  }

  function actualizar(estado) {
    poner("puntos", estado.puntos);
    poner("lineas", estado.lineas);
    if (ultimo.terminado !== estado.terminado) {
      ultimo.terminado = estado.terminado;
      el.finPuntos.textContent = estado.puntos + " puntos";
      el.capaFin.classList.toggle("oculta", !estado.terminado);
    }
  }

  return { preparar, actualizar };
})();
