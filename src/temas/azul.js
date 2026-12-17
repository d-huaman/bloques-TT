// Tema base: fondo azul marino oscuro, bloques e interfaz azules.
// Para crear otro tema: copia este archivo, cambia nombre y colores, y regístralo en index.html.
window.B = window.B || {};
B.temas = B.temas || {};

B.temas.azul = {
  nombre: "Azul", // texto que aparece en el menú Tema
  colores: {
    fondo: "#0b1424",        // fondo de toda la pantalla
    fondoTablero: "#0d182b", // fondo dentro del tablero
    borde: "#2c4a73",        // marco del tablero y panel
    tinta: "#5d9de6",        // bloques e íconos
    tintaTenue: "rgba(93, 157, 230, 0.13)", // celdas apagadas de la vista previa
    texto: "#a9c8f0",
    textoTenue: "#5f7fa8",
    barra: "#0f1d33",        // barra inferior
  },
  // tipo: "bloque" | "apagada" | "fantasma"
  dibujarCelda(ctx, x, y, s, tipo) {
    const color = tipo === "apagada" ? this.colores.tintaTenue : this.colores.tinta;
    const opacidad = tipo === "fantasma" ? 0.3 : 1;
    B.dibujo.celdaLCD(ctx, x, y, s, color, opacidad);
  },
};
