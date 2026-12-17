// Distribución de los botones táctiles: dónde está cada uno y cómo intercambiarlos.
// La distribución por defecto está en config.js (controles.posiciones); la del jugador se guarda
// en el celular y se aplica al jugar. Cada botón conserva su ícono y su acción; solo cambia de lugar.
window.B = window.B || {};
B.controles = B.controles || {};

B.controles.distribucion = (function () {
  let contenedor = null;
  let posiciones = {};     // control → [columna, fila]
  let elegido = null;      // botón tocado y a la espera del segundo toque (modo edición)

  const base = () => B.config.controles.posiciones;
  const copia = (o) => JSON.parse(JSON.stringify(o));

  // ¿La distribución guardada es válida? Mismos botones, en lugares de la distribución base, sin repetir.
  function valida(d) {
    if (!d || typeof d !== "object") return false;
    const claves = Object.keys(base());
    if (Object.keys(d).length !== claves.length) return false;
    const permitidos = new Set(Object.values(base()).map((p) => p.join(",")));
    const usados = new Set();
    for (const clave of claves) {
      const p = d[clave];
      if (!Array.isArray(p) || p.length !== 2) return false;
      const lugar = p.join(",");
      if (!permitidos.has(lugar) || usados.has(lugar)) return false;
      usados.add(lugar);
    }
    return true;
  }

  // Coloca cada botón en su lugar de la cuadrícula y marca el elegido.
  function aplicar() {
    contenedor.querySelectorAll("[data-control]").forEach((boton) => {
      const p = posiciones[boton.dataset.control];
      boton.style.gridColumn = p[0];
      boton.style.gridRow = p[1];
      boton.classList.toggle("elegido", boton.dataset.control === elegido);
    });
  }

  // Un toque en modo edición: el primero elige, el segundo intercambia (tocar el mismo lo suelta).
  function tocar(control) {
    if (elegido === null) {
      elegido = control;
    } else if (elegido === control) {
      elegido = null;
    } else {
      [posiciones[elegido], posiciones[control]] = [posiciones[control], posiciones[elegido]];
      elegido = null;
      B.ajustes.guardar("botones", posiciones);
    }
    aplicar();
  }

  function conectar(elemento) {
    contenedor = elemento;
    const guardada = B.ajustes.leer("botones", null);
    posiciones = valida(guardada) ? guardada : copia(base());
    aplicar();
  }

  function empezarEdicion() {
    elegido = null;
    contenedor.classList.add("editando");
    B.controles.botones.alTocarEnEdicion(tocar);
    aplicar();
  }

  function terminarEdicion() {
    elegido = null;
    contenedor.classList.remove("editando");
    B.controles.botones.alTocarEnEdicion(null);
    aplicar();
  }

  // Vuelve a la distribución de config.js y borra la guardada.
  function restablecer() {
    posiciones = copia(base());
    elegido = null;
    B.ajustes.borrar("botones");
    aplicar();
  }

  return { conectar, empezarEdicion, terminarEdicion, restablecer };
})();
