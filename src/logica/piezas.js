// Formas de las piezas, giro y orden de aparición ("bolsa de 7").
// Lógica pura: no usa pantalla ni colores.
window.B = window.B || {};

B.piezas = (function () {
  const FORMAS = {
    I: [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
    O: [[1,1],[1,1]],
    T: [[0,1,0],[1,1,1],[0,0,0]],
    S: [[0,1,1],[1,1,0],[0,0,0]],
    Z: [[1,1,0],[0,1,1],[0,0,0]],
    J: [[1,0,0],[1,1,1],[0,0,0]],
    L: [[0,0,1],[1,1,1],[0,0,0]],
  };
  const TIPOS = Object.keys(FORMAS);

  // Gira una matriz cuadrada en sentido horario.
  function girarMatriz(m) {
    const n = m.length;
    return m.map((fila, y) => fila.map((_, x) => m[n - 1 - x][y]));
  }

  // Crea una pieza nueva centrada arriba del tablero.
  function crear(tipo, columnas) {
    const forma = FORMAS[tipo].map((f) => f.slice());
    const x = Math.floor((columnas - forma.length) / 2);
    const y = tipo === "I" ? -1 : 0; // la I tiene su fila llena en la segunda fila de la matriz
    return { tipo, forma, x, y };
  }

  // Generador "bolsa de 7": baraja las 7 piezas y las entrega antes de repetir.
  function crearBolsa(aleatorio = Math.random) {
    let bolsa = [];
    return function siguiente() {
      if (bolsa.length === 0) {
        bolsa = TIPOS.slice();
        for (let i = bolsa.length - 1; i > 0; i--) {
          const j = Math.floor(aleatorio() * (i + 1));
          [bolsa[i], bolsa[j]] = [bolsa[j], bolsa[i]];
        }
      }
      return bolsa.pop();
    };
  }

  return { FORMAS, TIPOS, girarMatriz, crear, crearBolsa };
})();
