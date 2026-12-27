// Qué recomienda el test de la guía de entrenamiento. Lo usa ../guias.js.
window.recomendarGuia = function ({ peso, estado, rutina }) {
  if (peso === "yo") {
    const extras = [];
    if (estado === "si") {
      extras.push("Para que el entrenamiento se adapte a cómo llegas, el peso lo tiene que llevar la app. Lo puedes probar en tus primeras 16 sesiones y decidir después.");
    }
    if (rutina === "mia") {
      extras.push('Montar <a href="#tu-rutina">tu propia rutina</a> es parte de PRO.');
    }
    return {
      id: "tu-decides",
      titulo: "Tú decides el peso",
      porque: "Tienes una rutina hecha, tu registro y las métricas avanzadas, gratis. En cada ejercicio ves lo que hiciste la última vez y decides tú.",
      extra: extras.join(" ")
    };
  }
  const extra = rutina === "mia"
    ? 'Y puedes hacerlo <a href="#tu-rutina">con tu propia rutina</a>.'
    : "";
  if (estado === "si") {
    return {
      id: "como-llegas",
      titulo: "La app mira cómo llegas",
      porque: "La app pone el peso y lo adapta a cómo estás ese día. Al instalar ya viene encendido, así que no tienes que activar nada.",
      extra
    };
  }
  return {
    id: "la-app-propone",
    titulo: "La app te propone el peso",
    porque: "Abres la sesión con el peso puesto y entrenas. Para no contestar a las preguntas del día, apágalas en Ajustes › Autorregulación y VFC.",
    extra
  };
};
