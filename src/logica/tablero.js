// Cuadrícula del tablero, colisiones y borrado de líneas. Lógica pura.
window.B = window.B || {};

B.tablero = (function () {
  // Crea una cuadrícula vacía: celdas en 0 = libre, en otro valor = ocupada.
  function crear(columnas, filas) {
    return Array.from({ length: filas }, () => new Array(columnas).fill(0));
  }

  // ¿La pieza cabe con su forma en la posición (x, y)?
  // Se permite que sobresalga por arriba (y < 0) mientras no choque.
  function cabe(grilla, forma, x, y) {
    for (let fy = 0; fy < forma.length; fy++) {
      for (let fx = 0; fx < forma[fy].length; fx++) {
        if (!forma[fy][fx]) continue;
        const cx = x + fx, cy = y + fy;
        if (cx < 0 || cx >= grilla[0].length || cy >= grilla.length) return false;
        if (cy >= 0 && grilla[cy][cx]) return false;
      }
    }
    return true;
  }

  // Fila (y) donde quedaría la pieza si cayera en vertical hasta chocar.
  function filaDeCaida(grilla, forma, x, y) {
    while (cabe(grilla, forma, x, y + 1)) y++;
    return y;
  }

  // Fija la pieza en la grilla. Devuelve false si quedó alguna celda por encima del tablero.
  function fijar(grilla, pieza) {
    let dentro = true;
    pieza.forma.forEach((fila, fy) => fila.forEach((v, fx) => {
      if (!v) return;
      const cy = pieza.y + fy;
      if (cy < 0) { dentro = false; return; }
      grilla[cy][pieza.x + fx] = pieza.tipo;
    }));
    return dentro;
  }

  // Borra las filas completas y devuelve cuántas se borraron.
  function borrarLineas(grilla) {
    const columnas = grilla[0].length;
    let borradas = 0;
    for (let y = grilla.length - 1; y >= 0; y--) {
      if (grilla[y].every((c) => c)) {
        grilla.splice(y, 1);
        grilla.unshift(new Array(columnas).fill(0));
        borradas++;
        y++; // revisar de nuevo la misma fila (ahora tiene la de arriba)
      }
    }
    return borradas;
  }

  return { crear, cabe, filaDeCaida, fijar, borrarLineas };
})();
