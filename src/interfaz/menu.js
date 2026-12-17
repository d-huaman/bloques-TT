// Menú de inicio y sus pantallas: capas que se superponen al juego (no son pantallas aparte).
// Pantallas: principal, duracion (contrarreloj), rankings, tema, botones y confirmar (abandonar).
// No decide nada del juego: pide las acciones a main.js mediante `preparar(acciones)`.
window.B = window.B || {};

B.menu = (function () {
  const PANTALLAS = ["principal", "duracion", "rankings", "tema", "botones", "confirmar"];
  let acciones = {};
  let actual = null; // pantalla visible, o null si no hay menú

  const capa = (nombre) => document.getElementById("menu-" + nombre);

  // Muestra una pantalla y oculta las demás. Al abrir un menú, la partida queda en pausa.
  function mostrar(nombre) {
    if (actual === "botones" && nombre !== "botones") acciones.editarBotones(false);
    actual = nombre;
    PANTALLAS.forEach((n) => capa(n).classList.toggle("oculta", n !== nombre));
    acciones.pausar();
    if (nombre === "rankings") pintarRankings();
    if (nombre === "tema") marcarTema();
    if (nombre === "botones") acciones.editarBotones(true);
  }

  function ocultar() {
    if (actual === "botones") acciones.editarBotones(false);
    actual = null;
    PANTALLAS.forEach((n) => capa(n).classList.add("oculta"));
  }

  const abierto = () => actual !== null;

  // Una columna por ranking: Clásico, Contrarreloj 3 min, Contrarreloj 5 min (según los modos).
  function pintarRankings() {
    const contenedor = document.getElementById("rankings-columnas");
    contenedor.replaceChildren();
    Object.keys(B.modos).forEach((modo) => {
      B.modos[modo].rankings().forEach((r) => {
        const columna = document.createElement("div");
        columna.className = "columna";
        const titulo = document.createElement("h3");
        titulo.append(r.titulo);
        if (r.subtitulo) { titulo.append(document.createElement("br"), r.subtitulo); }
        const lista = document.createElement("ol");
        lista.className = "ranking";
        B.vistaRanking.llenar(lista, B.ranking.leer(modo, r.duracion));
        columna.append(titulo, lista);
        contenedor.append(columna);
      });
    });
  }

  // Botones de duración del contrarreloj (valores en config.js).
  function crearDuraciones() {
    const lista = document.getElementById("lista-duraciones");
    B.config.contrarreloj.duraciones.forEach((minutos) => {
      const boton = document.createElement("button");
      boton.textContent = minutos + " min";
      boton.addEventListener("click", () => acciones.iniciar("contrarreloj", minutos));
      lista.append(boton);
    });
  }

  // Botones de tema (uno por tema registrado). El actual queda marcado.
  function crearTemas() {
    const lista = document.getElementById("lista-temas");
    Object.keys(B.temas).forEach((clave) => {
      const boton = document.createElement("button");
      boton.className = "opcion";
      boton.dataset.tema = clave;
      boton.textContent = B.temas[clave].nombre;
      boton.addEventListener("click", () => { acciones.elegirTema(clave); marcarTema(); });
      lista.append(boton);
    });
  }

  function marcarTema() {
    document.querySelectorAll("#lista-temas [data-tema]").forEach((boton) => {
      boton.setAttribute("aria-pressed", String(boton.dataset.tema === acciones.temaActual()));
    });
  }

  // acciones: { iniciar(modo, duracion), pausar(), elegirTema(clave), temaActual(),
  //             editarBotones(activar), restablecerBotones() }
  function preparar(accionesMain) {
    acciones = accionesMain;
    crearDuraciones();
    crearTemas();

    document.querySelectorAll("[data-ir]").forEach((boton) =>
      boton.addEventListener("click", () => mostrar(boton.dataset.ir)));
    document.querySelectorAll("[data-iniciar]").forEach((boton) =>
      boton.addEventListener("click", () => acciones.iniciar(boton.dataset.iniciar, null)));

    document.getElementById("btn-restablecer").addEventListener("click", () => acciones.restablecerBotones());
    document.getElementById("btn-listo").addEventListener("click", () => mostrar("principal"));
    document.getElementById("btn-abandonar").addEventListener("click", () => mostrar("principal"));
    document.getElementById("btn-seguir").addEventListener("click", ocultar);
  }

  return { preparar, mostrar, ocultar, abierto };
})();
