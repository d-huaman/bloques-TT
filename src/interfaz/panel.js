// Panel lateral (puntos, nivel o tiempo, líneas, interruptores) y capas de pausa y fin de partida.
window.B = window.B || {};

B.panel = (function () {
  let el = {};
  let ultimo = {};

  function preparar() {
    el = {
      puntos: document.getElementById("valor-puntos"),
      etiquetaNivel: document.getElementById("etiqueta-nivel"),
      nivel: document.getElementById("valor-nivel"),
      lineas: document.getElementById("valor-lineas"),
      btnFantasma: document.getElementById("btn-fantasma"),
      capaPausa: document.getElementById("capa-pausa"),
      capaFin: document.getElementById("capa-fin"),
      finTitulo: document.getElementById("fin-titulo"),
      finModo: document.getElementById("fin-modo"),
      finPuntos: document.getElementById("fin-puntos"),
      finMensaje: document.getElementById("fin-mensaje"),
      finRanking: document.getElementById("fin-ranking"),
    };
    ultimo = {};
  }

  // Solo toca el HTML cuando un valor cambia.
  function poner(clave, valor) {
    if (ultimo[clave] === valor) return;
    ultimo[clave] = valor;
    el[clave].textContent = valor;
  }

  // Milisegundos → "m:ss" (redondea hacia arriba: muestra 0:00 solo cuando el tiempo se acabó).
  function formatoTiempo(ms) {
    const segundos = Math.ceil(ms / 1000);
    return Math.floor(segundos / 60) + ":" + String(segundos % 60).padStart(2, "0");
  }

  // Capa de fin: modo jugado, motivo, puntaje y ranking de ese modo (resalta el puntaje nuevo).
  function mostrarFin(estado, ranking) {
    el.finTitulo.textContent = estado.motivoFin === "tiempo" ? "¡Se acabó el tiempo!" : "Fin de la partida";
    el.finModo.textContent = B.modos[estado.modo].nombre(estado);
    el.finPuntos.textContent = estado.puntos + " puntos";
    el.finMensaje.textContent = ranking && ranking.posicion >= 0 ? "¡Entraste al top! Puesto " + (ranking.posicion + 1) : "";
    B.vistaRanking.llenar(el.finRanking, ranking ? ranking.lista : [], ranking ? ranking.posicion : -1);
  }

  // ranking: resultado de B.ranking.agregar, disponible cuando la partida terminó.
  function actualizar(estado, ranking) {
    poner("puntos", estado.puntos);
    // Contrarreloj: "Tiempo" con cuenta regresiva. Clásico: "Nivel".
    const contrarreloj = estado.tiempoRestante !== null;
    poner("etiquetaNivel", contrarreloj ? "Tiempo" : "Nivel");
    poner("nivel", contrarreloj ? formatoTiempo(estado.tiempoRestante) : estado.nivel);
    poner("lineas", estado.lineas);

    if (ultimo.fantasma !== estado.fantasma) {
      ultimo.fantasma = estado.fantasma;
      el.btnFantasma.setAttribute("aria-pressed", String(estado.fantasma));
    }
    const pausa = estado.pausado && !estado.terminado;
    if (ultimo.pausa !== pausa) {
      ultimo.pausa = pausa;
      el.capaPausa.classList.toggle("oculta", !pausa);
    }
    if (ultimo.terminado !== estado.terminado) {
      ultimo.terminado = estado.terminado;
      if (estado.terminado) mostrarFin(estado, ranking);
      el.capaFin.classList.toggle("oculta", !estado.terminado);
    }
  }

  return { preparar, actualizar };
})();
