// Service worker: guarda todos los archivos del juego para usarlo sin internet.
//
// IMPORTANTE: sube VERSION en CADA cambio que subas a GitHub. Si no cambia este número,
// el celular no se entera de que hay una versión nueva y sigue usando la guardada.
// Si agregas un archivo nuevo al juego, agrégalo también a ARCHIVOS.
const VERSION = 2;
const CACHE = "bloques-v" + VERSION;

// Rutas relativas a este archivo (www/).
const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icono-192.png",
  "./assets/icono-512.png",
  "./src/config.js",
  "./src/logica/piezas.js",
  "./src/logica/tablero.js",
  "./src/logica/puntaje.js",
  "./src/modos/clasico.js",
  "./src/modos/contrarreloj.js",
  "./src/logica/juego.js",
  "./src/almacenamiento/ajustes.js",
  "./src/almacenamiento/ranking.js",
  "./src/temas/azul.js",
  "./src/temas/gris.js",
  "./src/interfaz/iconos.js",
  "./src/interfaz/dibujo.js",
  "./src/interfaz/rankings.js",
  "./src/interfaz/panel.js",
  "./src/interfaz/menu.js",
  "./src/interfaz/estilos.css",
  "./src/controles/repeticion.js",
  "./src/controles/botones.js",
  "./src/controles/distribucion.js",
  "./src/controles/teclado.js",
  "./src/main.js",
];

// Instalación: descarga todo de la red (sin usar la caché del navegador) y lo guarda.
// Si falta un solo archivo, la instalación falla y se sigue usando la versión anterior.
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARCHIVOS.map((ruta) => new Request(ruta, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

// Activación: borra las versiones viejas y toma el control de la app abierta.
self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(nombres.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Peticiones: primero lo guardado; la red solo si algo no está guardado.
self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  evento.respondWith(
    caches.open(CACHE).then((cache) =>
      cache.match(evento.request, { ignoreSearch: true }).then((guardado) =>
        guardado ||
        fetch(evento.request).catch(() =>
          evento.request.mode === "navigate" ? cache.match("./index.html") : Response.error()
        )
      )
    )
  );
});
