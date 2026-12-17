// Panel lateral (puntos, nivel, líneas, interruptores) y capas de pausa y fin de partida.
window.B = window.B || {};

B.panel = (function () {
  let el = {};
  let ultimo = {};

  function preparar() {
    el = {
      puntos: document.getElementById("valor-puntos"),
      nivel: document.getElementById("valor-nivel"),
      lineas: document.getElementById("valor-lineas"),
      btnFantasma: document.getElementById("btn-fantasma"),
      capaPausa: document.getElementById("capa-pausa"),
      capaFin: document.getElementById("capa-fin"),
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

  // Lista del ranking en la capa de fin; resalta el puntaje nuevo si entró.
  function mostrarRanking(ranking) {
    el.finRanking.replaceChildren();
    if (!ranking) { el.finMensaje.textContent = ""; return; }
    el.finMensaje.textContent = ranking.posicion >= 0 ? "¡Entraste al top! Puesto " + (ranking.posicion + 1) : "";
    ranking.lista.forEach((puntos, i) => {
      const fila = document.createElement("li");
      if (i === ranking.posicion) fila.className = "nuevo";
      const lugar = document.createElement("span");
      lugar.textContent = i + 1 + ".";
      const valor = document.createElement("span");
      valor.textContent = puntos;
      fila.append(lugar, valor);
      el.finRanking.append(fila);
    });
  }

  // ranking: resultado de B.ranking.agregar, disponible cuando la partida terminó.
  function actualizar(estado, ranking) {
    poner("puntos", estado.puntos);
    poner("nivel", estado.nivel);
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
      el.finPuntos.textContent = estado.puntos + " puntos";
      mostrarRanking(estado.terminado ? ranking : null);
      el.capaFin.classList.toggle("oculta", !estado.terminado);
    }
  }

  return { preparar, actualizar };
})();
