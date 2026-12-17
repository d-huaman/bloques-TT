// Ajustes que se recuerdan en el celular (localStorage): tema, fantasma y distribución de botones.
// Cada ajuste se guarda como JSON bajo la clave prefijoClave + nombre (ej. "bloques.ajustes.tema").
window.B = window.B || {};

B.ajustes = (function () {
  const clave = (nombre) => B.config.ajustes.prefijoClave + nombre;

  // Valor guardado, o `defecto` si no hay nada o está dañado.
  function leer(nombre, defecto) {
    try {
      const texto = localStorage.getItem(clave(nombre));
      return texto === null ? defecto : JSON.parse(texto);
    } catch (error) {
      return defecto;
    }
  }

  function guardar(nombre, valor) {
    try {
      localStorage.setItem(clave(nombre), JSON.stringify(valor));
    } catch (error) {
      // Sin almacenamiento disponible: el juego sigue, solo no se recuerda el ajuste.
    }
  }

  function borrar(nombre) {
    try {
      localStorage.removeItem(clave(nombre));
    } catch (error) {
      // Nada que borrar.
    }
  }

  return { leer, guardar, borrar };
})();
