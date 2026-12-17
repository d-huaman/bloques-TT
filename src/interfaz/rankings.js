// Dibuja una lista de ranking (la usan la capa de fin de partida y la pantalla de Rankings).
window.B = window.B || {};

B.vistaRanking = {
  // Llena la lista <ol> con los puntajes. Si `posicion` >= 0, resalta ese puesto (el puntaje nuevo).
  llenar(ol, puntajes, posicion = -1) {
    ol.replaceChildren();
    if (puntajes.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "vacio";
      vacio.textContent = "—";
      ol.append(vacio);
      return;
    }
    puntajes.forEach((puntos, i) => {
      const fila = document.createElement("li");
      if (i === posicion) fila.className = "nuevo";
      const lugar = document.createElement("span");
      lugar.textContent = i + 1 + ".";
      const valor = document.createElement("span");
      valor.textContent = puntos;
      fila.append(lugar, valor);
      ol.append(fila);
    });
  },
};
