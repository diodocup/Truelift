// Guía de nutrición: abrir una opción cada vez, test de tres preguntas y botón
// de descarga según el móvil. No guarda ni envía nada.
(function () {
  "use strict";

  const ancha = window.matchMedia("(min-width: 1000px)");
  const suave = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  // ---------- Opciones ----------
  const botones = [...document.querySelectorAll("[data-opciones] .op-card button")];

  function pintar(abierto) {
    botones.forEach((boton) => {
      const abre = boton === abierto;
      boton.setAttribute("aria-expanded", String(abre));
      document.getElementById(boton.getAttribute("aria-controls")).hidden = !abre;
    });
  }

  function abrir(id, { bajar = false } = {}) {
    const tarjeta = document.getElementById(id);
    const boton = tarjeta?.querySelector("button");
    if (!boton || !botones.includes(boton)) return false;
    pintar(boton);
    if (bajar) tarjeta.scrollIntoView({ behavior: suave, block: "start" });
    return true;
  }

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const estaba = boton.getAttribute("aria-expanded") === "true";
      // En ancho siempre hay una abierta: sin panel quedaría un hueco.
      if (estaba && ancha.matches) return;
      pintar(estaba ? null : boton);
      // Al cerrarse la de arriba, la tocada puede quedar fuera de la pantalla.
      if (!estaba && boton.getBoundingClientRect().top < 0) {
        boton.closest(".op-card").scrollIntoView({ block: "start" });
      }
    });
  });

  // truelift.es/nutricion/#registro abre esa opción directamente.
  const pedida = () => decodeURIComponent(window.location.hash.slice(1));
  if (!abrir(pedida(), { bajar: true })) pintar(ancha.matches ? botones[0] : null);
  window.addEventListener("hashchange", () => abrir(pedida(), { bajar: true }));
  ancha.addEventListener("change", () => {
    const ninguna = botones.every((b) => b.getAttribute("aria-expanded") === "false");
    if (ancha.matches && ninguna) pintar(botones[0]);
  });

  // ---------- Test ----------
  const test = document.querySelector("[data-test]");
  const resultado = document.querySelector("[data-resultado]");

  function recomendar({ parecido, contar, entreno }) {
    if (contar === "nada" && parecido === "si") {
      return {
        id: "sin-contar",
        titulo: "Sin contar calorías",
        porque: "Comes parecido y no quieres contar: es justo para lo que está pensada. Pésate, come como siempre y deja que la revisión semanal te diga si hay que mover algo.",
        extra: entreno === "si"
          ? "Comer más los días de entreno necesita un objetivo de calorías. Empieza por aquí y, si más adelante te apetece, cambias."
          : ""
      };
    }
    const extra = entreno === "si"
      ? 'Cuando le hayas cogido el ritmo, activa el extra de <a href="#ciclado">más hidratos los días de entreno</a>.'
      : "";
    if (contar === "apuntar") {
      return {
        id: "registro",
        titulo: "Apuntando lo que comes",
        porque: parecido === "si"
          ? "Como repites mucho, apuntarás rápido: copias las comidas de otro día y listo. A cambio sabrás si comes lo previsto."
          : "Como cada día es distinto, apuntarlo es la mejor forma de saber si comes lo previsto.",
        extra
      };
    }
    return {
      id: "objetivo",
      titulo: "Con un objetivo de calorías",
      porque: contar === "nada"
        ? "Ir sin contar funciona cuando comes parecido. Como lo tuyo cambia de un día a otro, te irá mejor una cifra como guía. No tienes que apuntar nada."
        : "Tienes una cifra diaria y su reparto en comidas como referencia, sin tener que apuntar lo que comes.",
      extra
    };
  }

  test?.addEventListener("change", () => {
    const r = Object.fromEntries(new FormData(test));
    if (!r.parecido || !r.contar || !r.entreno) return;
    const { id, titulo, porque, extra } = recomendar(r);
    resultado.innerHTML =
      `<p>Empieza por aquí:</p><h3>${titulo}</h3><p>${porque}</p>` +
      (extra ? `<p>${extra}</p>` : "") +
      `<a class="button primary" href="#${id}">Ver esta opción</a>`;
  });
  test?.addEventListener("submit", (e) => e.preventDefault());

  // El mismo enlace dos veces no cambia el hash: hay que abrir a mano.
  resultado?.addEventListener("click", (e) => {
    const enlace = e.target.closest('a[href^="#"]');
    if (enlace && enlace.hash === window.location.hash) abrir(enlace.hash.slice(1), { bajar: true });
  });

  // ---------- Descarga (mismo criterio que script.js) ----------
  const ua = navigator.userAgent || "";
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const tienda = apple ? "ios" : /Android/i.test(ua) ? "android" : null;
  if (tienda) {
    document.querySelectorAll("a[data-store-cta]").forEach((a) => {
      const destino = a.getAttribute(`data-store-${tienda}`);
      if (destino) a.setAttribute("href", destino);
    });
  }
})();
