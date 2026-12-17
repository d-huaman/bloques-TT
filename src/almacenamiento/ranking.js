// Rankings guardados en el celular (localStorage). Solo puntajes: sin fecha ni nombre.
// Un ranking independiente por modo y duración. Funciona sin internet.
window.B = window.B || {};

B.ranking = (function () {
  // Clave de guardado. Ejemplos: "bloques.ranking.clasico", "bloques.ranking.contrarreloj.3"
  function clave(modo, duracion) {
    const base = B.config.ranking.prefijoClave + modo;
    return duracion ? base + "." + duracion : base;
  }

  // Lista de puntajes (de mayor a menor). Si no hay nada o está dañado, devuelve [].
  function leer(modo, duracion) {
    try {
      const lista = JSON.parse(localStorage.getItem(clave(modo, duracion)));
      if (!Array.isArray(lista)) return [];
      return lista.filter(Number.isFinite).sort((a, b) => b - a).slice(0, B.config.ranking.puestos);
    } catch (error) {
      return [];
    }
  }

  function guardar(modo, duracion, lista) {
    try {
      localStorage.setItem(clave(modo, duracion), JSON.stringify(lista));
    } catch (error) {
      // Sin almacenamiento disponible: el juego sigue, solo no se recuerda el ranking.
    }
  }

  // Agrega un puntaje si entra al top. Devuelve { lista, posicion }:
  // posicion = índice (desde 0) del puntaje nuevo, o -1 si no entró (no se guarda).
  // Un empate queda debajo de los puntajes iguales que ya estaban. El 0 nunca entra.
  function agregar(modo, puntos, duracion) {
    const lista = leer(modo, duracion);
    let posicion = lista.findIndex((p) => puntos > p);
    if (posicion === -1) posicion = lista.length;
    if (puntos <= 0 || posicion >= B.config.ranking.puestos) return { lista, posicion: -1 };
    lista.splice(posicion, 0, puntos);
    lista.splice(B.config.ranking.puestos);
    guardar(modo, duracion, lista);
    return { lista, posicion };
  }

  return { leer, agregar };
})();
