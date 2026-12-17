// Tema LCD gris, como la referencia original.
window.B = window.B || {};
B.temas = B.temas || {};

B.temas.gris = {
  nombre: "Gris", // texto que aparece en el menú Tema
  colores: {
    fondo: "#a4a4a4",
    fondoTablero: "#a4a4a4",
    borde: "#1a1a1a",
    tinta: "#111111",
    tintaTenue: "rgba(0, 0, 0, 0.12)",
    texto: "#111111",
    textoTenue: "#555555",
    barra: "#c3c8c8",
  },
  dibujarCelda(ctx, x, y, s, tipo) {
    const color = tipo === "apagada" ? this.colores.tintaTenue : this.colores.tinta;
    const opacidad = tipo === "fantasma" ? 0.28 : 1;
    B.dibujo.celdaLCD(ctx, x, y, s, color, opacidad);
  },
};
