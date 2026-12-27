// Qué recomienda el test de la guía de nutrición. Lo usa ../guias.js.
const ETAPAS = { perder: "Definición", mantener: "Normocalórica", ganar: "Volumen" };

window.recomendarGuia = function ({ meta, ...resto }) {
  const forma = formaDeLlevarla(resto);
  const etapa = ETAPAS[meta];
  return {
    ...forma,
    titulo: `${etapa} ${forma.titulo.charAt(0).toLowerCase()}${forma.titulo.slice(1)}`,
    extra: [
      `Empieza creando un bloque de ${etapa.toLowerCase()} en el <a href="#planificador">planificador</a>.`,
      forma.extra
    ].filter(Boolean).join(" ")
  };
};

function formaDeLlevarla({ parecido, contar, entreno }) {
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
