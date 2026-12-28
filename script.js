document.documentElement.classList.add("js");

const englishTranslations = {
  "TrueLift | Entrenamiento de fuerza y progresión automática": "TrueLift | Strength training and automatic progression",
  "TrueLift | El entrenador que planifica tu progresión": "TrueLift | The coach that plans your progression",
  "Métricas avanzadas gratis y, con PRO, un entrenador que decide cuánto peso cargar en cada serie, te explica por qué y frena cuando acumulas fatiga. Sin anuncios y sin cuenta. 16 sesiones de entrenamiento con PRO incluidas.": "Free advanced metrics and, with PRO, a coach that decides how much weight to load on every set, explains why and holds back when fatigue builds up. No ads, no account. 16 training sessions with PRO included.",

  "TrueLift inicio": "TrueLift home",
  "Abrir menú": "Open menu",
  "Cómo funciona": "How it works",
  "Progreso": "Progress",
  "Planes": "Plans",
  "Nutrición": "Nutrition",
  "Capturas": "Screenshots",
  "Seleccionar idioma": "Select language",
  "Descargar gratis": "Download free",

  "App de fuerza e hipertrofia · Android y iOS": "Strength and hypertrophy app · Android and iOS",
  "Un entrenador en tu bolsillo.": "A coach in your pocket.",
  "Las apps de registro guardan lo que haces. TrueLift decide lo que haces después: cuánto peso cargar en cada serie, cuándo mantener y cuándo frenar. Y te explica el porqué.": "Workout loggers save what you did. TrueLift decides what you do next: how much weight to load on each set, when to hold and when to back off. And it explains why.",
  "Disponible en Google Play": "Get it on Google Play",
  "Disponible en": "Available on",
  "iOS disponible pronto": "iOS coming soon",
  "Disponible pronto en": "Coming soon to",
  "Abrir aplicación web": "Open web app",
  "Resumen de TrueLift": "TrueLift at a glance",
  "Opiniones de usuarios": "User reviews",
  "Métricas avanzadas gratis": "Free advanced metrics",
  "Sin anuncios": "No ads",
  "Sin cuenta ni email": "No account or email",
  "16 sesiones de entrenamiento con PRO incluidas": "16 training sessions with PRO included",
  "Sesión en curso: objetivo de repeticiones y RIR, carga sugerida, tu última sesión en verde y explicación de por qué sube la carga": "Session in progress: rep and RIR target, suggested load, your last green session and the reason the load goes up",

  "Por qué TrueLift": "Why TrueLift",
  "Deja de preguntarte si hoy toca subir peso.": "Stop wondering whether today is the day to add weight.",
  "Con PRO, cada vez que abres una sesión, TrueLift ya ha comparado tu última sesión con tu histórico y ha tomado la decisión por ti. Lo pruebas gratis en tus primeras 16 sesiones.": "With PRO, every time you open a session, TrueLift has already compared your last workout with your history and made the call for you. Try it free for your first 16 sessions.",
  "Si cumples, subes": "Hit the target, move up",
  "Cuando completas las repeticiones con el RIR previsto, calcula una subida proporcionada al ejercicio y cargable con tus discos.": "When you complete the reps at the planned RIR, it calculates an increase that fits the exercise and the plates you own.",
  "Si no llegas, consolidas": "Miss it, consolidate",
  "Si faltan repeticiones o el esfuerzo se dispara, mantiene la carga para que consolides antes de volver a subir.": "If reps are missing or the effort shoots up, it holds the load so you consolidate before moving up again.",
  "Si acumulas fatiga, frena": "Fatigue builds up, it backs off",
  "Tu sueño, estrés, molestias y VFC también cuentan: puede frenar subidas, bajar intensidad o proponer una descarga.": "Your sleep, stress, aches and HRV count too: it can block increases, lower intensity or suggest a deload.",
  "Sin IA improvisando: un algoritmo estable y explicable. Mismos datos, misma decisión, y siempre con el motivo a la vista.": "No AI improvising: a stable, explainable algorithm. Same data, same decision, and the reason is always on screen.",

  "Abre la app, entrena, guarda. El resto lo hace TrueLift.": "Open the app, train, save. TrueLift does the rest.",
  "Pestaña Registro con la sesión que toca y el estado para entrenar de hoy desglosado": "Log tab with today's session and a breakdown of today's readiness to train",
  "Abre la sesión que toca": "Open today's session",
  "Rutina lista desde el primer día según tus días de entreno y tu nivel. Con PRO, un estado diario de 0 a 100 te dice cómo llegas.": "A routine ready from day one, based on your training days and level. With PRO, a daily 0–100 readiness score tells you how you are arriving.",
  "Registro serie a serie con la carga sugerida, el objetivo de repeticiones y RIR y tu última sesión en verde": "Set-by-set logging with the suggested load, the rep and RIR target and your last green session",
  "Registra serie a serie": "Log set by set",
  "Objetivo de repeticiones y RIR, tu última sesión a la vista y cronómetro de descanso. Con PRO, además, la carga sugerida para cada serie.": "Rep and RIR target, your last session in view and a rest timer. With PRO, the suggested load for every set too.",
  "Sesión guardada con el rendimiento frente a tu base, tonelaje, series, RPE y duración": "Saved session with performance against your baseline, tonnage, sets, RPE and duration",
  "Guarda y recibe el veredicto": "Save and get the verdict",
  "Rendimiento de la sesión frente a tu histórico, con récords y niveles al momento. Con PRO, la carga ya programada para la próxima.": "Session performance against your history, with records and levels on the spot. With PRO, the load already set for the next one.",

  "Métricas avanzadas, gratis: mide si de verdad estás progresando.": "Advanced metrics, free: measure whether you are really progressing.",
  "Nada de gráficas de relleno. Cada dato responde a una pregunta concreta sobre tu entrenamiento, y todas estas métricas están en la versión gratuita.": "No filler charts. Every number answers a specific question about your training, and all of these metrics are in the free version.",
  "Rendimiento de cada sesión frente a tu propio histórico, no frente a una tabla.": "Each session's performance against your own history, not against a chart.",
  "Nivel de fuerza por ejercicio según tu peso corporal, sexo y edad.": "Strength level per exercise, relative to your body weight, sex and age.",
  "1RM estimado, tonelaje y marcas personales, celebrados en el momento.": "Estimated 1RM, tonnage and personal bests, celebrated the moment you hit them.",
  "Estado para entrenar y VFC día a día, y el informe mensual para compartir.": "Readiness to train and HRV, day by day, plus a monthly report to share.",
  "Capturas de la pestaña Progreso": "Progress tab screenshots",
  "Pestaña Progreso con el estado para entrenar, la valoración general y el rendimiento de sesión": "Progress tab with readiness to train, the overall assessment and session performance",
  "Nivel de fuerza global y por ejercicio, con el progreso hacia el siguiente nivel": "Overall and per-exercise strength level, with progress towards the next level",

  "Gratis vs PRO": "Free vs PRO",
  "Mide gratis. Pasa a PRO para que TrueLift decida tu carga.": "Measure for free. Go PRO and let TrueLift decide your load.",
  "Gratis": "Free",
  "para siempre": "forever",
  "Entrena con tu rutina y entiende tu progreso con métricas avanzadas.": "Train with your routine and understand your progress with advanced metrics.",
  "Rutina prefijada y progresión automática": "Preset routine and automatic progression",
  "Rutina prefijada, en el gimnasio o en casa": "Preset routine, at the gym or at home",
  "Fotos de progreso con la luz igualada y vídeo de tu evolución": "Progress photos with matched light and a video of your progress",
  "Comparador de fotos con la luz igualada y vídeo de tu evolución": "Photo comparison with matched light and a video of your progress",
  "Volumen y frecuencia semanal por grupo muscular": "Weekly volume and frequency per muscle group",
  "Calculadora de discos, calentamiento y cronómetro": "Plate calculator, warm-up sets and rest timer",
  "Copias de seguridad": "Backups",
  "Descargar en Google Play": "Download on Google Play",
  "mensual · anual · pago único": "monthly · annual · one-time",
  "Todo lo de Gratis, más:": "Everything in Free, plus:",
  "Rutina totalmente configurable y rutinas descargables": "Fully configurable routine and downloadable programmes",
  "Autorregulación por sueño, estrés, molestias y VFC": "Autoregulation by sleep, stress, aches and HRV",
  "Descarga guiada y descarga automática por fatiga": "Guided deload and automatic deload on fatigue",
  "Modalidades de pago de PRO": "PRO payment options",
  "Mensual": "Monthly",
  "sin permanencia": "cancel anytime",
  "Anual": "Annual",
  "Pago único": "One-time",
  "Al instalar tienes PRO completo durante tus primeras 16 sesiones de entrenamiento. Sin email, sin tarjeta, sin cargos automáticos. Si no eliges plan, sigues en la versión gratuita con tu historial y tus métricas intactos.": "When you install, you get full PRO access for your first 16 training sessions. No email, no card, no automatic charges. If you do not pick a plan, you keep the free version with your history and metrics intact.",
  "Ver la comparativa completa, función por función": "See the full comparison, feature by feature",
  "Función": "Feature",
  "Volumen y frecuencia semanal": "Weekly volume and frequency",
  "Progreso, marcas personales y rendimiento": "Progress, personal bests and performance",
  "Compartir entrenamiento": "Share workouts",
  "Informe mensual de tu progreso para compartir": "Monthly progress report to share",
  "Copias de seguridad": "Backups",
  "Cambiar un ejercicio por otro": "Swap one exercise for another",
  "Configurar series, RIR, reps y descanso": "Configure sets, RIR, reps and rest",
  "Cambiar el patrón de un ejercicio y renombrar sesiones": "Change an exercise's movement pattern and rename sessions",
  "Rutinas descargables: express, especialización, peso libre…": "Downloadable programmes: express, specialisation, free weights…",
  "Progresión ajustada a déficit, mantenimiento o superávit": "Progression adjusted to deficit, maintenance or surplus",
  "Plan de nutrición: temporada y ajuste semanal": "Nutrition plan: season and weekly adjustment",
  "Incluido": "Included",
  "No incluido": "Not included",

  "Captura de la pestaña Nutrición": "Nutrition tab screenshot",
  "Pestaña Nutrición con el peso-tendencia, el estado de la fase de déficit y la temporada por bloques": "Nutrition tab with trend weight, the deficit phase status and the season in blocks",
  "Capa de nutrición": "Nutrition layer",
  "Defines tus bloques de volumen, mantenimiento y definición, y cada día anotas solo tu peso. Una vez por semana, la app compara tu ritmo real con el previsto y, si hace falta, te propone un ajuste. Puedes seguirlo de dos formas: eliges una al empezar y la cambias cuando quieras.": "You define your bulking, maintenance and cutting blocks, and each day you log one thing: your weight. Once a week the app compares your real rate with the planned one and, if needed, suggests an adjustment. You can follow it in two ways: you choose one at the start and can change it whenever you want.",
  "Ajustar tu alimentación habitual, si sueles comer parecido cada día: la app te propone cambios concretos, como algo más o menos de un alimento o más pasos, y tú los aplicas por tu cuenta. Sin contar calorías.": "Adjust your usual diet, if you tend to eat similarly every day: the app suggests concrete changes, such as a little more or less of a food or more steps, and you apply them yourself. No calorie counting.",
  "Trabaja con tu peso-tendencia, no con el número de un día suelto.": "It works with your trend weight, not with a single day's reading.",
  "Un semáforo te avisa si el ritmo elegido es sensato para tu punto de partida.": "A traffic light warns you if the chosen rate is sensible for your starting point.",
  "La fase de dieta gobierna la progresión: entrenamiento y nutrición van de la mano.": "The diet phase drives progression: training and nutrition go hand in hand.",

  "Privacidad y sin publicidad": "Privacy and no advertising",
  "Cero publicidad": "Zero advertising",
  "Ni banners ni vídeos. Nada interrumpe tu entrenamiento.": "No banners, no videos. Nothing interrupts your training.",
  "Instala y entrena. No hay que registrarse ni dar tu email.": "Install it and train. No sign-up and no email needed.",
  "Tus datos, en tu móvil": "Your data stays on your phone",
  "Tu rutina y tu historial se procesan en tu dispositivo y el desarrollador no puede consultarlos.": "Your routine and history are processed on your device and the developer cannot access them.",

  "Así se ve TrueLift.": "This is what TrueLift looks like.",
  "Registro": "Log",
  "Sesión en curso": "Session in progress",
  "Sesión guardada": "Saved session",
  "Valoración general": "Overall assessment",
  "Estado para entrenar y rendimiento de una sesión concreta frente a su histórico": "Readiness to train and the performance of one session against its history",
  "Rendimiento por sesión": "Performance per session",
  "Nivel de fuerza": "Strength level",
  "1RM estimado de un ejercicio con la evolución de la carga y del e1RM por sesión": "Estimated 1RM for an exercise with the load and e1RM trend per session",
  "1RM estimado": "Estimated 1RM",
  "VFC y frecuencia cardíaca en reposo por día, con tu banda de referencia y marcas personales": "Daily HRV and resting heart rate with your reference range, and personal bests",
  "VFC · PRO": "HRV · PRO",
  "Nutrición · PRO": "Nutrition · PRO",
  "Ajuste semanal de nutrición expresado en calorías y en gramos de tus propios alimentos": "Weekly nutrition adjustment in calories and in grams of your own foods",
  "Ajuste semanal · PRO": "Weekly adjustment · PRO",
  "Ajustes de la app: rutina, material disponible, autorregulación y VFC, nutrición y modo descarga": "App settings: routine, available equipment, autoregulation and HRV, nutrition and deload mode",
  "Ajustes": "Settings",
  "Desliza para ver más →": "Swipe to see more →",

  "Preguntas frecuentes": "Frequently asked questions",
  "Lo que conviene saber antes de instalar.": "What you should know before installing.",
  "¿Qué incluye la versión gratuita?": "What does the free version include?",
  "¿Qué pasa cuando completas las 16 sesiones de entrenamiento con PRO?": "What happens when you complete the 16 PRO training sessions?",
  "Ningún cargo: la prueba no pide tarjeta. Al terminar, la app pasa sola a la versión gratuita y eso implica:": "No charge: the trial asks for no card. When it ends, the app switches to the free version by itself, which means:",
  "Las funciones PRO que hubieras activado (autorregulación, VFC, fase de dieta, descarga guiada, nutrición…) quedan desactivadas.": "Any PRO features you had turned on (autoregulation, HRV, diet phase, guided deload, nutrition…) are switched off.",
  "Si personalizaste o importaste tu rutina, vuelves a la rutina estándar de la versión gratuita. Se conservan los cambios de ejercicio que la versión gratuita permite.": "If you customised or imported your routine, you go back to the standard free routine. The exercise swaps the free version allows are kept.",
  "Tu historial y tus métricas se conservan. La progresión automática es parte de PRO: en la versión gratuita la app te propone el peso de tu última sesión y decides tú cuándo subir.": "Your history and metrics are kept. Automatic progression is part of PRO: in the free version the app suggests your last session's weight and you decide when to go up.",
  "La rutina personalizada no se borra: queda guardada y reaparece tal y como la dejaste si más adelante pasas a PRO.": "Your custom routine is not deleted: it stays saved and comes back exactly as you left it if you upgrade to PRO later.",
  "¿Cómo se paga TrueLift PRO?": "How do I pay for TrueLift PRO?",
  "Como prefieras: suscripción mensual, suscripción anual o un pago único que desbloquea PRO para siempre. Las suscripciones no tienen permanencia. La compra queda asociada a tu cuenta de Google o Apple y puedes restaurarla si cambias de dispositivo.": "However you prefer: a monthly subscription, an annual subscription or a one-time payment that unlocks PRO forever. Subscriptions have no lock-in. The purchase is tied to your Google or Apple account and can be restored if you change device.",
  "¿Tiene publicidad o necesito crear una cuenta?": "Are there ads, or do I need an account?",
  "No y no. TrueLift no muestra publicidad y no requiere registro. Tu historial se procesa en tu móvil y el desarrollador no puede consultarlo; los servicios de compra, descarga y analítica opcional tratan solo los datos descritos en la política de privacidad.": "No and no. TrueLift shows no ads and requires no sign-up. Your history is processed on your phone and the developer cannot access it; the purchase, download and optional analytics services only handle the data described in the privacy policy.",
  "¿Necesito medir la VFC para usar la autorregulación?": "Do I need to measure HRV to use autoregulation?",
  "No. La VFC (variabilidad de la frecuencia cardíaca) es una señal opcional que dan relojes y bandas de pulso y que suele avisar de la fatiga antes que el rendimiento. Si la mides, la app la integra con el resto de señales; si no, la autorregulación funciona con tu descanso, tu estrés, tus molestias y tu rendimiento reciente.": "No. HRV (heart rate variability) is an optional signal from watches and chest straps that usually flags fatigue before performance does. If you measure it, the app blends it with the other signals; if not, autoregulation works from your sleep, stress, aches and recent performance.",
  "¿Sirve para hipertrofia o solo para fuerza?": "Is it for hypertrophy or only for strength?",
  "Las rutinas de la versión gratuita están orientadas a hipertrofia. En PRO puedes configurar series, repeticiones, RIR y descansos para priorizar fuerza si ese es tu objetivo.": "The free routines are geared towards hypertrophy. In PRO you can configure sets, reps, RIR and rest to prioritise strength if that is your goal.",
  "¿Puedo usarla si entreno con mancuernas o máquinas?": "Can I use it if I train with dumbbells or machines?",
  "Sí. Indicas el material que tienes y TrueLift propone cargas que realmente puedas montar con tus discos, microcargas y mancuernas.": "Yes. You tell it the equipment you have and TrueLift suggests loads you can actually set up with your plates, microplates and dumbbells.",
  "¿Dónde puedo consultar el manual de la app?": "Where can I read the app manual?",
  "Puedes": "You can",
  "descargar el manual de TrueLift en PDF": "download the TrueLift manual as a PDF",
  "con la explicación de todas las pantallas y funciones, gratuitas y PRO.": "with an explanation of every screen and feature, free and PRO.",

  "Deja de improvisar. Empieza a progresar.": "Stop improvising. Start progressing.",
  "Gratis, sin anuncios y sin cuenta. Instala, entrena y mide tu progreso con métricas avanzadas; con PRO, deja que TrueLift decida la carga.": "Free, no ads, no account. Install it, train and measure your progress with advanced metrics; with PRO, let TrueLift decide the load.",

  "TrueLift - Un entrenador en tu bolsillo.": "TrueLift - A coach in your pocket.",
  "Privacidad y aviso legal": "Privacy and legal notice",
  "Manual (PDF)": "Manual (PDF)",
  "Web del autor": "Author's website",
  "Descargar gratis en Google Play": "Download free on Google Play",
  "Decisión de hoy · Pierna 2": "Today's call · Legs 2",
  "Serie 2/12": "Set 2/12",
  "Carga": "Load",
  "Objetivo": "Target",
  "Mantenemos la carga y seguimos intentando lograr el objetivo.": "We hold the load and keep going for the target.",
  "Descargar en la App Store": "Download on the App Store",
  "16 sesiones PRO incluidas": "16 PRO sessions included",
  "16 sesiones PRO": "16 PRO sessions",
  "Sesión en curso · serie a serie": "Workout in progress · set by set",
  "Rendimiento": "Performance",
  "De cada sesión frente a tu propio histórico, no frente a una tabla.": "Of every session against your own history, not against a table.",
  "Nivel": "Level",
  "Progresión automática: carga sugerida en cada serie": "Automatic progression: suggested load for every set",
  "1RM estimado, tonelaje y celebración de récords y niveles": "Estimated 1RM, tonnage and record and level celebrations",
  "Nivel de fuerza por ejercicio y por grupo muscular": "Strength level by exercise and by muscle group",
  "Progresión automática: TrueLift decide la carga de cada serie y cuándo subirla": "Automatic progression: TrueLift decides the load for every set and when to increase it",
  "Métricas avanzadas: rendimiento, nivel por ejercicio y por grupo muscular, 1RM estimado y marcas personales": "Advanced metrics: performance, level by exercise and muscle group, estimated 1RM and personal bests",
  "Series efectivas y frecuencia semanal por grupo muscular, frente a la zona objetivo y a lo previsto por tu rutina.": "Effective sets and weekly frequency per muscle group, against the target zone and what your routine planned.",
  "Volumen semanal": "Weekly volume",
  "Métricas avanzadas · gratis": "Advanced metrics · free",
  "De fuerza por ejercicio y por grupo muscular, según tu peso corporal, sexo y edad.": "Of strength per exercise and per muscle group, based on your bodyweight, sex and age.",
  "Marcas": "Records",
  "Estado · PRO": "Readiness · PRO",

  "¿Vienes de otra app? Trae tu historial": "Coming from another app? Bring your history",
  "TrueLift importa tu historial de entrenamiento desde Hevy y Strong con el archivo de exportación que generan esas apps. Tus sesiones, ejercicios, series y cargas entran en TrueLift, así que empiezas con tu progreso real: tus métricas y tus niveles parten de tu histórico desde el primer día y, con PRO, la progresión automática decide con tus datos.": "TrueLift imports your training history from Hevy and Strong using the export file those apps create. Your sessions, exercises, sets and loads come into TrueLift, so you start from your real progress: your metrics and levels build on your history from day one and, with PRO, automatic progression decides with your data.",
  "Hevy y Strong son marcas de sus respectivos titulares. TrueLift no está afiliada ni asociada a ellas.": "Hevy and Strong are trademarks of their respective owners. TrueLift is not affiliated with or endorsed by them.",
  "Vengo de Hevy o Strong, ¿pierdo mi historial?": "I'm coming from Hevy or Strong. Do I lose my history?",
  "No. TrueLift puede importar tu historial de entrenamiento desde Hevy y Strong a partir del archivo de exportación que generan esas apps: sesiones, ejercicios, series y cargas se incorporan a tu registro y tus métricas parten de tu histórico real, sin empezar de cero; con PRO, la progresión automática también trabaja con él. Hevy y Strong son marcas de sus respectivos titulares y TrueLift no está afiliada ni asociada a ellas.": "No. TrueLift can import your training history from Hevy and Strong using the export file those apps generate: sessions, exercises, sets and loads are added to your log, and your metrics build on your real history instead of starting from scratch; with PRO, automatic progression works with it too. Hevy and Strong are trademarks of their respective owners and TrueLift is not affiliated with or endorsed by them.",

  // Reloj conectado (Health Connect · Apple Salud)
  "Reloj": "Watch",
  "Conecta tu smartwatch": "Connect your smartwatch",
  "Apple Salud": "Apple Health",
  "Apple Watch · Garmin · Samsung Galaxy Watch · Pixel Watch · Polar · y muchos más": "Apple Watch · Garmin · Samsung Galaxy Watch · Pixel Watch · Polar · and many more",
  "Tu reloj ya sabe cómo has dormido. Ahora TrueLift también.": "Your watch already knows how you slept. Now TrueLift does too.",
  "Conecta tu smartwatch o tu pulsera a través de Health Connect en Android o de Apple Salud en iOS. TrueLift aprovecha lo que tu reloj ya mide para ajustar tu entrenamiento y tu nutrición, sin que tengas que anotarlo.": "Connect your smartwatch or fitness band through Health Connect on Android or Apple Health on iOS. TrueLift uses what your watch already measures to adjust your training and nutrition, with nothing to type in.",
  "Del reloj a TrueLift": "From your watch to TrueLift",
  "Tu reloj o pulsera": "Your watch or band",
  "Mide tu sueño, tu pulso, tus pasos y tus entrenos, como ya hace cada día.": "Tracks your sleep, heart rate, steps and workouts, just as it already does every day.",
  "Health Connect · Apple Salud": "Health Connect · Apple Health",
  "La app de tu marca guarda ahí tus datos, dentro de tu propio móvil.": "Your brand's app stores your data there, on your own phone.",
  "Los lee con tu permiso y los tiene en cuenta en cada decisión.": "Reads them with your permission and factors them into every decision.",
  "Si duermes mal, lo tiene en cuenta": "Slept badly? It takes that into account",
  "Tu sueño y tu pulso en reposo llegan solos a tu estado diario. Si hoy vienes cansado, TrueLift lo sabe antes de proponerte subir peso.": "Your sleep and resting heart rate flow straight into your daily readiness. If you show up tired, TrueLift knows before it suggests adding weight.",
  "Tu cardio se apunta solo": "Your cardio logs itself",
  "Las carreras, rutas en bici o sesiones de natación que grabe tu reloj pasan a tu historial con su intensidad y cuentan en tu fatiga.": "The runs, rides and swims your watch records go into your history with their intensity and count towards your fatigue.",
  "Pasos y peso, directos a nutrición": "Steps and weight, straight to nutrition",
  "Tus pasos, tu gasto diario y el peso de tu báscula conectada alimentan la capa de nutrición sin que los copies a mano.": "Your steps, daily energy expenditure and the weight from your connected scale feed the nutrition layer, with no copying by hand.",
  "Solo lectura, nada sale del móvil": "Read-only, nothing leaves your phone",
  "TrueLift solo lee lo que tú autorizas y nunca envía tus datos a ningún servidor. Puedes retirar el permiso cuando quieras.": "TrueLift only reads what you allow and never sends your data to any server. You can revoke access whenever you like.",
  "Relojes y pulseras compatibles": "Compatible watches and bands",
  "Marcas de relojes y pulseras compatibles": "Compatible watch and band brands",
  "Funciona con cualquier reloj, pulsera o báscula cuya app sincronice con Health Connect (Android) o Apple Salud (iOS). Los datos que llegan dependen de lo que comparta la app de cada marca.": "Works with any watch, band or scale whose app syncs with Health Connect (Android) or Apple Health (iOS). Which data comes through depends on what each brand's app shares.",
  "Apple, Apple Watch y Apple Salud son marcas de Apple Inc. Health Connect, Google Pixel Watch y Fitbit son marcas de Google LLC. Las demás marcas citadas pertenecen a sus respectivos titulares. TrueLift no está afiliada ni asociada a ninguna de ellas.": "Apple, Apple Watch and Apple Health are trademarks of Apple Inc. Health Connect, Google Pixel Watch and Fitbit are trademarks of Google LLC. All other brands mentioned belong to their respective owners. TrueLift is not affiliated or associated with any of them.",
  "Reloj conectado: Health Connect y Apple Salud": "Connected watch: Health Connect and Apple Health",
  "Conectar tu smartwatch con Health Connect o Apple Salud": "Connect your smartwatch via Health Connect or Apple Health",
  "Si tu reloj la mide y lo conectas a través de Health Connect o Apple Salud, llega sola, sin anotarla.": "If your watch measures it and you connect it through Health Connect or Apple Health, it comes in on its own, with nothing to type.",
  "¿Qué relojes son compatibles con TrueLift?": "Which watches work with TrueLift?",
  "Cualquier reloj, pulsera o báscula cuya app sincronice con Health Connect en Android o con Apple Salud en iOS: Apple Watch, Garmin, Samsung Galaxy Watch, Google Pixel Watch, Fitbit, Polar, Suunto, Coros, Amazfit, Xiaomi, Withings o Whoop, entre otros. TrueLift no se conecta al reloj directamente: lee lo que la app de tu marca guarda en la plataforma de salud de tu móvil, así que los datos disponibles dependen de lo que esa app comparta.": "Any watch, band or scale whose app syncs with Health Connect on Android or Apple Health on iOS: Apple Watch, Garmin, Samsung Galaxy Watch, Google Pixel Watch, Fitbit, Polar, Suunto, Coros, Amazfit, Xiaomi, Withings or Whoop, among others. TrueLift doesn't connect to the watch directly: it reads what your brand's app stores in your phone's health platform, so the data available depends on what that app shares.",
  "Es una función PRO. Se activa en Ajustes, dentro de Autorregulación y VFC, y el acceso es solo de lectura: puedes retirarlo cuando quieras.": "It's a PRO feature. You turn it on in Settings, under Autoregulation and HRV, and access is read-only: you can revoke it whenever you like.",

  // TrueLift Escritorio y nutrición: calorías, macros, reparto en comidas y menú con IA
  "Secciones": "Sections",
  "Escritorio": "Desktop",
  "Tu entrenador en el bolsillo": "Your coach, in your pocket",
  "Las otras apps guardan lo que haces. TrueLift decide lo que haces después: cuánto peso cargar en cada serie, cuándo avanzar y cuándo frenar. Y además te explica por qué.": "Other apps log what you do. TrueLift decides what you do next: how much weight to load on every set, when to push on and when to hold back. And it tells you why.",
  "Tus métricas de la app en pantalla grande, y algunas más": "Your app metrics on a big screen, plus a few more",
  "Nutrición: temporada, ajuste semanal, calorías, macros y menú con IA": "Nutrition: season, weekly adjustment, calories, macros and AI menu",
  "TrueLift Escritorio: consulta tus datos en el ordenador": "TrueLift Escritorio: view your data on your computer",
  "Gasto estimado, calorías y macros de tu fase": "Estimated burn, calories and macros for your phase",
  "Reparto en comidas y menú semanal con la IA que elijas": "Meal split and weekly menu with the AI of your choice",
  "Calorías, macros y menú": "Calories, macros and menu",
  "¿Comes distinto cada día o quieres más control? Sigue un objetivo de calorías.": "Eat differently every day or want more control? Follow a calorie target.",
  "TrueLift convierte tu fase en una cifra diaria de calorías, repartida en macros y comidas, y te ayuda a llevarla a un menú de verdad. Tu báscula sigue mandando: las revisiones semanales actualizan la cifra cuando aceptas sus propuestas.": "TrueLift turns your phase into a daily calorie figure, split into macros and meals, and helps you turn it into a real menu. Your scale still has the final say: weekly reviews update the figure when you accept their proposals.",
  "Cuánto gastas y cuánto comer": "How much you burn and how much to eat",
  "La app estima lo que gastas con tu cuerpo, tu trabajo, tus pasos y tus entrenos, y te da las calorías para perder, mantener o ganar al ritmo de tu fase. Y te enseña de dónde sale cada parte.": "The app estimates what you burn from your body, your job, your steps and your workouts, and gives you the calories to lose, maintain or gain at your phase's pace. It also shows you where each part comes from.",
  "Tus macros del día": "Your daily macros",
  "La proteína recomendada para tu fase, la grasa que prefieras dentro de lo recomendado y los hidratos que cuadran el total, en gramos y en g/kg. ¿Quieres comer otra cifra? La corriges a mano.": "The protein recommended for your phase, the fat you prefer within the recommended range and the carbs that make up the total, in grams and g/kg. Want to eat a different number? Just correct it by hand.",
  "Repartido en tus comidas": "Split across your meals",
  "Elige 3, 4 o 5 comidas y mira las calorías y los gramos de cada una. Hazlas más grandes o más pequeñas y marca la de antes y la de después de entrenar: llevan más hidratos.": "Choose 3, 4 or 5 meals and see the calories and grams in each one. Make them bigger or smaller and mark your pre- and post-workout meals: they get more carbs.",
  "Tu menú semanal con IA": "Your weekly menu with AI",
  "Responde unas preguntas (país, presupuesto, supermercado, tiempo para cocinar, alergias y gustos) y la app prepara el prompt con tus cifras. Lo pegas en la IA que prefieras y te propone un menú de siete días con cantidades, recetas y lista de la compra.": "Answer a few questions (country, budget, supermarket, cooking time, allergies and tastes) and the app writes the prompt with your numbers. Paste it into the AI you prefer and it suggests a seven-day menu with quantities, recipes and a shopping list.",
  "La IA la eliges tú": "You choose the AI",
  "TrueLift no se conecta a ninguna IA: el prompt se prepara en tu móvil y solo sale de él cuando tú lo copias o lo compartes. El menú que proponga la IA es orientativo, así que revisa sus recetas y sus cantidades. Está pensado para adultos sanos y no sustituye el consejo de un profesional.": "TrueLift does not connect to any AI: the prompt is prepared on your phone and only leaves it when you copy or share it. The menu the AI suggests is only a guide, so check its recipes and quantities. It is designed for healthy adults and does not replace advice from a professional.",
  "Tarjeta Energía diaria con el gasto teórico, las calorías ajustadas a tu fase y de dónde sale el gasto": "Daily energy card with the theoretical burn, the calories adjusted for your phase and where the burn comes from",
  "Macros del día: proteína y grasa con su deslizador e hidratos que se ajustan solos, en gramos y en gramos por kilo": "Daily macros: protein and fat with their sliders and carbs that adjust on their own, in grams and grams per kilo",
  "Reparto en comidas con las calorías y los gramos de proteína, hidratos y grasa de cada comida y las comidas de antes y después de entrenar": "Meal split with the calories and grams of protein, carbs and fat for each meal, and the pre- and post-workout meals",
  "Asistente Crea tu menú semanal con IA: país, presupuesto, supermercado y tiempo para cocinar": "Create your weekly menu with AI assistant: country, budget, supermarket and cooking time",
  "TrueLift Escritorio · novedad": "TrueLift Escritorio · new",
  "Tu progreso, en la pantalla grande.": "Your progress, on the big screen.",
  "TrueLift Escritorio es un visor para el ordenador: importas tu copia de seguridad y consultas tus datos en grande, incluidas algunas vistas que no caben en el móvil. Todo se registra y se cambia en la app.": "TrueLift Escritorio is a viewer for your computer: import your backup and browse your data on a big screen, including some views that do not fit on your phone. Everything is logged and changed in the app.",
  "TrueLift Escritorio, sección Mi resumen: días entrenados, valoración general, peso tendencia, estado para entrenar y lo más relevante de tus datos": "TrueLift Escritorio, My summary section: days trained, overall rating, trend weight, readiness to train and the highlights of your data",
  "Tu bloque en una línea de tiempo: rendimiento por sesión, peso y entrenos sobre las mismas fechas, con las fases de nutrición": "Your block on a timeline: performance per session, weight and workouts on the same dates, with the nutrition phases",
  "Solo en el escritorio": "Desktop only",
  "Tu bloque en una línea de tiempo": "Your block on a timeline",
  "Tus métricas, en grande": "Your metrics, full size",
  "Lo más relevante de tus datos, tu constancia, tu peso y tu estado para entrenar de un vistazo, con gráficas que se leen sin hacer zoom.": "The highlights of your data, your consistency, your weight and your readiness to train at a glance, with charts you can read without zooming in.",
  "Más de lo que cabe en el móvil": "More than fits on your phone",
  "Tu bloque en una línea de tiempo, la comparación de dos periodos, cada serie de cada ejercicio y tu recuperación noche a noche.": "Your block on a timeline, a comparison of two periods, every set of every exercise and your recovery night by night.",
  "Tu nutrición, a la vista": "Your nutrition, in view",
  "Tu pauta, tus macros y comidas, cómo vas en tu fase y tu plan de temporada con la ilustración de tu cuerpo, tal como los guarda la app.": "Your plan, your macros and meals, how your phase is going and your season plan with the illustration of your body, just as the app stores them.",
  "Informes y evolución física": "Reports and body progress",
  "Un informe del mes para imprimir o guardar en PDF, tus contornos y tus fotos de progreso comparadas lado a lado.": "A monthly report to print or save as a PDF, your body measurements and your progress photos compared side by side.",
  "Un informe del mes para imprimir o guardar en PDF, tus contornos y tus fotos de progreso comparadas lado a lado, con el encuadre que hiciste en la app.": "A monthly report to print or save as a PDF, your body measurements and your progress photos compared side by side, with the framing you did in the app.",
  "Cómo empezar con TrueLift Escritorio": "How to get started with TrueLift Escritorio",
  "En la app": "In the app",
  "Ajustes → Copia de seguridad → Exportar copia. Si quieres, exporta también tus fotos.": "Settings → Backup → Export backup. If you like, export your photos too.",
  "En el ordenador": "On your computer",
  "Abre TrueLift Escritorio y arrastra el archivo a la ventana.": "Open TrueLift Escritorio and drag the file into the window.",
  "Solo en tu navegador": "Only in your browser",
  "Tus datos se procesan y se guardan en tu navegador: TrueLift no los recibe.": "Your data is processed and stored in your browser: TrueLift never receives it.",
  "Abrir TrueLift Escritorio": "Open TrueLift Escritorio",
  "Datos de TrueLift Escritorio": "TrueLift Escritorio at a glance",
  "Sin instalar": "Nothing to install",
  "Por ahora, en español": "Spanish only, for now",
  "Energía diaria · PRO": "Daily energy · PRO",
  "Macros del día · PRO": "Daily macros · PRO",
  "Reparto en comidas · PRO": "Meal split · PRO",
  "Menú con IA · PRO": "AI menu · PRO",
  "¿Puedo ver mis datos de TrueLift en el ordenador?": "Can I see my TrueLift data on my computer?",
  "Sí, con TrueLift Escritorio. Exporta una copia de seguridad desde los ajustes de la app e impórtala en TrueLift Escritorio desde el navegador de tu ordenador: verás tus métricas y tu nutrición en grande, con algunas vistas que no caben en el móvil. Es solo para consultar: tus entrenos, tu rutina y tu dieta se registran y se cambian en la app.": "Yes, with TrueLift Escritorio. Export a backup from the app settings and import it into TrueLift Escritorio from your computer's browser: you will see your metrics and your nutrition on a big screen, with some views that do not fit on your phone. It is for viewing only: your workouts, your routine and your diet are logged and changed in the app.",
  "Tus datos se procesan y se guardan solo en tu navegador.": "Your data is processed and stored only in your browser.",
  "¿TrueLift usa IA para calcular mi dieta?": "Does TrueLift use AI to work out my diet?",
  "No. Las calorías, los macros y el reparto en comidas los calcula la app con un método estable, igual que la progresión. Si quieres un menú semanal, la app prepara un prompt con tus cifras y tus preferencias para que lo pegues en la IA que prefieras. TrueLift no se conecta a ninguna IA ni le envía nada por su cuenta.": "No. Calories, macros and the meal split are worked out by the app with a stable method, just like progression. If you want a weekly menu, the app prepares a prompt with your numbers and preferences for you to paste into the AI you prefer. TrueLift does not connect to any AI or send it anything on its own.",
  "Planificador": "Planner",
  "Mira cómo acabarás antes de empezar": "See where you'll end up before you start",
  "Pestaña Progreso con el rendimiento de cada sesión frente a tu histórico": "Progress tab with each session's performance against your history",
  "Cada récord y cada nivel nuevo, celebrados en el momento.": "Every record and every new level, celebrated on the spot.",
  "Cuando bates tu 1RM estimado o subes de nivel en un ejercicio, TrueLift te lo dice en plena sesión, con tu nombre y tu marca nueva. Porque progresar también tiene que notarse.": "When you beat your estimated 1RM or move up a level on an exercise, TrueLift tells you mid-session, with your name and your new mark. Because progress should feel like progress.",
  "Nuevo récord: tu 1RM estimado del ejercicio, en cuanto lo superas.": "New record: your estimated 1RM for the exercise, the moment you beat it.",
  "Nivel nuevo: de Principiante a Élite, y grados por encima para los fuera de serie, de Élite II a Élite V.": "New level: from Beginner to Elite, plus grades above it for the exceptional, from Elite II to Elite V.",
  "Y los grupos musculares que suben de nivel contigo.": "And the muscle groups that level up with you.",
  "Animación de nuevo récord: press inclinado con mancuernas, e1RM 65 kg": "New record animation: incline dumbbell press, e1RM 65 kg",
  "Sonido": "Sound",
  "Nuevo récord": "New record",
  "Animación de nivel nuevo: press inclinado con mancuernas sube a Avanzado, y también suben pectoral, hombro y tríceps": "New level animation: incline dumbbell press moves up to Advanced, along with chest, shoulders and triceps",
  "Nivel nuevo": "New level",
  "Nutrición y planificador de temporada: ajuste semanal, calorías, macros y menú con IA": "Nutrition and season planner: weekly adjustment, calories, macros and AI menu",
  "Planificador de temporada con proyección e ilustración de tu cuerpo, y ajuste semanal": "Season planner with projection and an illustration of your body, plus weekly adjustment",
  "Pestaña Nutrición con tu peso-tendencia frente al objetivo de la fase": "Nutrition tab with your trend weight against the phase goal",
  "Mira cómo acabas antes de empezar.": "See where you end up before you start.",
  "Encadena tus bloques de definición, mantenimiento y volumen. TrueLift proyecta tu peso, tu % graso y tu masa libre de grasa hasta el último día de la temporada y te enseña, con una ilustración orientativa, cómo cambiaría tu cuerpo del principio al final.": "Chain your cut, maintenance and bulk blocks. TrueLift projects your weight, body fat % and fat-free mass to the last day of the season and shows you, with an indicative illustration, how your body would change from start to finish.",
  "Ilustración orientativa del cuerpo al inicio de la temporada": "Indicative illustration of the body at the start of the season",
  "Ilustración orientativa del cuerpo al final de la temporada": "Indicative illustration of the body at the end of the season",
  "Inicial": "Start",
  "Final": "End",
  "Desliza para comparar el cuerpo inicial y el final": "Slide to compare the starting and final body",
  "Ilustración orientativa: cada cuerpo responde a su manera.": "Indicative illustration: every body responds in its own way.",
  "Tu temporada, en vídeo · PRO": "Your season, on video · PRO",
  "Mira tu cambio fase a fase, del primer día al último.": "Watch your change phase by phase, from day one to the last.",
  "TrueLift enlaza la ilustración de tu cuerpo de cada bloque (volumen, mantenimiento y definición) y te enseña cómo evolucionaría a lo largo de toda la temporada, con la semana y la fecha de cada momento.": "TrueLift links the illustration of your body for each block (bulk, maintenance and cut) and shows you how it would evolve across the whole season, with the week and date of every moment.",
  "Es una aproximación a partir de tu plan y de la proyección de peso y % graso, no una predicción exacta. Cada cuerpo responde a su manera.": "It's an approximation based on your plan and your projected weight and body fat %, not an exact prediction. Every body responds in its own way.",
  "Vídeo de ejemplo: la ilustración del cuerpo cambia semana a semana, de la primera definición al volumen y a la definición final": "Sample video: the body illustration changes week by week, from the first cut through the bulk to the final cut",
  "Ejemplo de temporada · de principio a fin": "Sample season · start to finish",
  "Pantalla Temporada: cómo cambiaría tu cuerpo, con la imagen inicial y la final, y la proyección de peso, % graso y masa libre de grasa": "Season screen: how your body would change, with the start and end images and the projection of weight, body fat % and fat-free mass",
  "Ejemplo de temporada · 32 semanas": "Sample season · 32 weeks",
  "Bloques de una temporada de ejemplo": "Blocks of a sample season",
  "Definición": "Cut",
  "12 sem · −0,5 %/sem": "12 wk · −0.5 %/wk",
  "Normo": "Maintenance",
  "4 sem": "4 wk",
  "Volumen": "Bulk",
  "16 sem · +0,25 %/sem": "16 wk · +0.25 %/wk",
  "Lo que proyecta la gráfica": "What the chart projects",
  "Peso": "Weight",
  "% graso": "Body fat %",
  "Masa libre de grasa": "Fat-free mass",
  "Tu temporada, por bloques": "Your season, block by block",
  "Elige cuánto dura cada bloque y a qué ritmo quieres perder o ganar. Un semáforo te avisa si ese ritmo es sensato para tu punto de partida.": "Choose how long each block lasts and how fast you want to lose or gain. A traffic light tells you whether that pace is sensible for your starting point.",
  "Tus números, semana a semana": "Your numbers, week by week",
  "La gráfica proyecta tu peso, tu % graso y tu masa libre de grasa hasta el final, para que sepas a dónde te lleva cada bloque.": "The chart projects your weight, body fat % and fat-free mass to the end, so you know where each block takes you.",
  "Músculo y grasa, estimados para ti": "Muscle and fat, estimated for you",
  "El reparto entre músculo y grasa se estima con tu experiencia entrenando, tu % graso y el ritmo que elijas. No es una tabla genérica.": "The split between muscle and fat is estimated from your training experience, your body fat % and the pace you choose. It is not a generic table.",
  "El objetivo, con imagen": "Your goal, in a picture",
  "Ves tu punto de partida y tu final lado a lado. El objetivo deja de ser un número en la báscula y se convierte en algo que quieres alcanzar.": "You see your starting point and your finish side by side. The goal stops being a number on the scale and becomes something you want to reach.",
  "Una guía, no una promesa": "A guide, not a promise",
  "La proyección y las imágenes son orientativas: parten de tus datos y de estimaciones medias, y cada cuerpo responde a su manera. Lo que manda es tu báscula: cada semana, la revisión compara tu tendencia real con el plan y te propone un ajuste si te desvías.": "The projection and the images are indicative: they start from your data and from average estimates, and every body responds in its own way. Your scale has the final say: every week, the review compares your real trend with the plan and suggests an adjustment if you drift.",
  "Sesión en curso con el descanso en marcha y la carga y las repeticiones estimadas de la siguiente serie": "Session in progress with the rest timer running and the estimated load and reps for the next set",
  "Descanso en marcha": "Rest timer running",
  "Disponibilidad media antes de una serie: con VFC baja y pulso en reposo alto, la app mantiene cargas y explica por qué": "Medium readiness before a set: with low HRV and a high resting heart rate, the app holds the loads and explains why",
  "Disponibilidad · PRO": "Readiness · PRO",
  "Cómo estás hoy: estrés, dolor articular, si estás enfermo, VFC nocturna, pulso en reposo y peso del día": "How are you today: stress, joint pain, whether you are ill, overnight HRV, resting heart rate and today's weight",
  "Cómo estás hoy · PRO": "How are you today · PRO",
  "Rendimiento de sesión": "Session performance",
  "Pestaña Rutina con la estructura, el material disponible, la duración de la sesión y las series por grupo muscular": "Routine tab with the structure, available equipment, session length and sets per muscle group",
  "Tu rutina": "Your routine",
  "Estructura de la rutina: dónde entrenas, días por semana y sistema de progresión, lineal simple o doble progresión": "Routine structure: where you train, days per week and progression system, simple linear or double progression",
  "Estructura y progresión": "Structure and progression",
  "Catálogo de rutinas PRO para gimnasio o casa, filtradas por días de entrenamiento": "Catalogue of PRO routines for the gym or home, filtered by training days",
  "Rutinas PRO": "PRO routines",
  "Crea tu rutina con IA: duración, material, molestias y estructura para generar el prompt": "Create your routine with AI: length, equipment, niggles and structure to generate the prompt",
  "Rutina con IA · PRO": "AI routine · PRO",
  "Volumen semanal por grupo muscular sobre la figura del cuerpo, con la zona objetivo de series": "Weekly volume per muscle group on a body figure, with the target set range",
  "Volumen y frecuencia": "Volume and frequency",
  "Técnica del ejercicio con la posición inicial y final, los músculos implicados y los pasos para hacerlo": "Exercise technique with the start and end positions, the muscles involved and the steps to perform it",
  "Técnica del ejercicio": "Exercise technique",
  "Informe mensual con sesiones, cumplimiento, récords, carga movida y el mes de un vistazo": "Monthly report with sessions, adherence, records, total load moved and the month at a glance",
  "Informe mensual": "Monthly report",
  "Planificador · PRO": "Planner · PRO",
  "Revisión de la semana: tu ritmo previsto frente a tu tendencia y la masa libre de grasa estimada": "Weekly review: your planned pace against your trend, and your estimated fat-free mass",
  "Esta semana · PRO": "This week · PRO",

  // Registro de comidas, widgets y novedades de la 2.2.0
  "Novedad · Registro de comidas": "New · Food log",
  "Apunta lo que comes en segundos": "Log what you eat in seconds",
  "Y dos widgets nuevos para Android": "Plus two new widgets for Android",
  "Planificador de temporada": "Season planner",
  "Reloj conectado": "Connected watch",
  "Informe semanal · novedad": "Weekly report · new",
  "Tu semana de entreno, pintada sobre tu cuerpo.": "Your training week, painted on your body.",
  "A un lado, lo que pedía tu rutina. Al otro, lo que has entrenado. De un vistazo ves qué músculos van al día y a cuáles les ha faltado trabajo.": "On one side, what your routine asked for. On the other, what you trained. At a glance you see which muscles are on track and which ones fell short.",
  "Los días que has entrenado, tus récords y las series de cada grupo muscular.": "The days you trained, your records and the sets for each muscle group.",
  "Al guardar cada sesión, un mapa muscular con lo que acabas de trabajar.": "When you save each session, a muscle map of what you have just worked.",
  "Y con PRO, el informe mensual pinta también el mes entero y te lo resume para compartir.": "And with PRO, the monthly report paints the whole month too, summed up and ready to share.",
  "Récords y niveles": "Records and levels",
  "Registro de sesiones, cardio y deporte": "Session, cardio and sport logging",
  "Informe semanal y, en Android, el widget «Tu semana»": "Weekly report and, on Android, the “Your week” widget",
  "Importar tu rutina desde Excel y tu historial de Hevy o Strong": "Import your routine from Excel and your history from Hevy or Strong",
  "Registro de comidas, con el informe de cómo va tu dieta": "Food log, with a report on how your diet is going",
  "Entreno corto, series alternas y vuelta suave tras una enfermedad": "Short workouts, alternating sets and a gentle return after illness",
  "Crear tus propios ejercicios y tu rutina desde cero": "Create your own exercises and your routine from scratch",
  "Registrar sesiones, cardio y deporte": "Log sessions, cardio and sport",
  "Publicar tus sesiones en Strava": "Post your sessions to Strava",
  "Informe semanal de lo que has entrenado": "Weekly report of what you trained",
  "Widget «Tu semana» (Android)": "“Your week” widget (Android)",
  "Crear ejercicios propios y rutinas desde cero": "Create your own exercises and routines from scratch",
  "Entreno corto y series alternas": "Short workouts and alternating sets",
  "Registro de comidas e informe de tu dieta": "Food log and diet report",
  "Hidratos según el entreno": "Carbs around training",
  "Widget «Comidas de hoy» (Android)": "“Today’s meals” widget (Android)",
  "Planifica tu temporada. Pésate. Contar calorías es opcional.": "Plan your season. Weigh yourself. Counting calories is optional.",
  "Seguir un objetivo de calorías, si tu alimentación varía de un día a otro o quieres más control: una cifra diaria repartida en macros y comidas, un menú semanal con IA y, si te ayuda, un registro de comidas.": "Follow a calorie target, if your eating varies from day to day or you want more control: a daily calorie figure split into macros and meals, a weekly menu with AI and, if it helps you, a food log.",
  "Registro de comidas · novedad": "Food log · new",
  "Apunta lo que comes en segundos.": "Log what you eat in seconds.",
  "Si sigues un objetivo de calorías, ahora puedes apuntar tus comidas sin salir de TrueLift: ves lo que llevas, lo que te queda y si tu plan está funcionando. Es opcional y funciona también sin conexión.": "If you follow a calorie target, you can now log your meals without leaving TrueLift: you see what you have eaten, what you have left and whether your plan is working. It is optional, and it also works offline.",
  "Busca lo que has comido": "Search for what you ate",
  "Más de 2.000 alimentos y platos de siempre, sin marcas entre las que rebuscar. Y lo último que apuntaste te espera arriba.": "More than 2,000 everyday foods and dishes, with no brands to dig through. And the last things you logged are waiting at the top.",
  "Di cuánto": "Say how much",
  "En gramos o en unidades, con sus calorías y sus macros a la vista antes de guardar. ¿No está? Créalo con los datos de la etiqueta o guarda tu propia receta.": "In grams or units, with calories and macros in view before you save. Not there? Create it from the label or save your own recipe.",
  "Mira cómo vas": "See how you are doing",
  "Lo que llevas, lo que te queda y los macros de cada comida. ¿Comes parecido? Copia lo de ayer o lo de otro día, o repítelo en los próximos.": "What you have eaten, what you have left and the macros of every meal. Do you eat much the same? Copy yesterday or another day, or repeat it over the next few.",
  "Entiende tu dieta": "Understand your diet",
  "Un informe con tus calorías y tus macros frente al objetivo, comida a comida, y de dónde sale tu energía. Sin notas, sin rachas y sin números en rojo.": "A report with your calories and macros against your target, meal by meal, and where your energy comes from. No grades, no streaks and no numbers in red.",
  "Más hidratos cuando entrenas. Algo menos cuando descansas.": "More carbs when you train. A bit less when you rest.",
  "Llega al entreno con más energía sin cambiar tu ritmo: lo que comes de más un día lo compensas otro, y la semana suma lo mismo.": "Get to your workout with more energy without changing your pace: what you eat extra one day you balance out on another, and the week adds up to the same.",
  "Tú eliges cuánta diferencia hay entre los días de entreno y los de descanso.": "You choose how big the gap is between training days and rest days.",
  "TrueLift te propone tus días de entreno, y se corrigen solos cuando guardas una sesión de fuerza.": "TrueLift suggests your training days, and they correct themselves when you save a strength session.",
  "Y si apuntas lo que comes, la app conoce mejor tu gasto: compara lo que esperaba con lo que ha pasado y, si hace falta, te propone corregir tu objetivo. Nunca lo cambia por su cuenta.": "And if you log what you eat, the app gets to know your energy burn better: it compares what it expected with what happened and, if needed, suggests correcting your target. It never changes it on its own.",
  "Para orientarte, no para obsesionarte": "To guide you, not to obsess you",
  "Los valores de los alimentos son orientativos y apuntar es opcional: si prefieres solo pesarte, tu plan funciona igual. Lo que comes se queda en tu móvil y viaja contigo en tu copia de seguridad. Está pensado para adultos sanos y no sustituye el consejo de un profesional.": "Food values are approximate and logging is optional: if you would rather just weigh yourself, your plan works all the same. What you eat stays on your phone and travels with you in your backup. It is designed for healthy adults and does not replace professional advice.",
  "Widgets · novedad": "Widgets · new",
  "TrueLift, también en tu pantalla de inicio.": "TrueLift, now on your home screen too.",
  "Dos widgets para saber cómo vas y apuntar lo que comes sin abrir la app. Ponlos juntos o quédate con el que más te sirva.": "Two widgets to see how you are doing and log what you eat without opening the app. Use them together or keep the one that suits you best.",
  "Comidas de hoy": "Today’s meals",
  "Lo que llevas, lo que te queda y tus macros, siempre a la vista.": "What you have eaten, what you have left and your macros, always in view.",
  "Lo que sueles comer, a un toque, con − y + para ajustar la cantidad.": "What you usually eat, one tap away, with − and + to adjust the amount.",
  "Busca cualquier alimento o copia lo de ayer sin entrar en la app.": "Search for any food or copy yesterday without opening the app.",
  "Anillos": "Rings",
  "Barras": "Bars",
  "Columnas": "Columns",
  "Tarjetas": "Cards",
  "Bloques": "Blocks",
  "Tu semana": "Your week",
  "Tus días de fuerza y tus minutos de cardio frente a tu objetivo.": "Your strength days and cardio minutes against your target.",
  "Con PRO, también tus pasos y las calorías de hoy.": "With PRO, your steps and today’s calories too.",
  "Cinco diseños para elegir el que mejor quede en tu pantalla.": "Five designs, so you can pick the one that looks best on your screen.",
  "Más novedades": "What else is new",
  "Y todo esto también es nuevo.": "And all of this is new too.",
  "Mejoras para que entrenar sea más fácil, también los días que no salen como esperabas.": "Improvements that make training easier, including on the days that do not go as planned.",
  "¿Hoy vas justo de tiempo?": "Short on time today?",
  "Elige la versión corta o la exprés de tu sesión y mira cuánto dura cada una. TrueLift aprovecha el tiempo que tienes, y ni tu rutina ni tu progresión se tocan.": "Choose the short or express version of your session and see how long each one takes. TrueLift makes the most of the time you have, and neither your routine nor your progression changes.",
  "Series alternas": "Alternating sets",
  "Alterna ejercicios y acaba antes: mientras haces uno, el otro se recupera. Cada uno mantiene su carga, su objetivo y su progresión.": "Alternate exercises and finish sooner: while you do one, the other recovers. Each keeps its load, its target and its progression.",
  "Vuelta suave tras una enfermedad": "A gentle return after illness",
  "Después de unos días sin poder entrenar, la app te prepara unas sesiones más ligeras. No cuentan para tu progresión, y luego sigues donde lo dejaste.": "After a few days unable to train, the app sets up some lighter sessions for you. They do not count towards your progression, and then you pick up where you left off.",
  "Tu rutina, desde cero": "Your routine, from scratch",
  "Empieza con una hoja en blanco, añade o quita sesiones y crea tus propios ejercicios, con tu foto y su técnica.": "Start with a blank page, add or remove sessions and create your own exercises, with your photo and their technique.",
  "Cardio y deporte": "Cardio and sport",
  "Fútbol, pádel, tenis, natación… Apunta el que hagas con su distancia, su ritmo y tus notas, y mira tu actividad por semana, mes o año.": "Soccer, padel, tennis, swimming… Log whatever you do with its distance, its pace and your notes, and see your activity by week, month or year.",
  "Consejos de TrueLift": "TrueLift tips",
  "Comentarios breves al empezar, mientras entrenas y al guardar, como los de un entrenador. Si no los quieres, se apagan.": "Short comments when you start, while you train and when you save, like a coach’s. If you do not want them, turn them off.",
  "Tus sesiones, en Strava": "Your sessions, on Strava",
  "Publica tus entrenos de fuerza con sus ejercicios, sus series y tus récords, a mano o automáticamente. Tú decides qué se incluye.": "Post your strength workouts with their exercises, their sets and your records, manually or automatically. You decide what is included.",
  "Tu año en TrueLift": "Your year in TrueLift",
  "Cuando termina el año, un resumen de todo lo que has conseguido: tus sesiones, tus récords y los kilos que has movido. Listo para compartir.": "When the year ends, a summary of everything you have achieved: your sessions, your records and the weight you have moved. Ready to share.",
  "Strava es una marca de Strava, Inc. TrueLift no está afiliada ni asociada a ella.": "Strava is a trademark of Strava, Inc. TrueLift is not affiliated or associated with it.",
  "Informe semanal": "Weekly report",
  "Registro de comidas · PRO": "Food log · PRO",
  "Cómo va tu dieta · PRO": "How your diet is going · PRO",
  "Rutina prefijada según tus días de entreno, cambio de ejercicios, registro de sesiones, cardio y deporte, métricas avanzadas (rendimiento, nivel de fuerza por ejercicio y por grupo muscular, 1RM estimado y marcas personales), volumen semanal, informe semanal y copias de seguridad. No es una demo: puedes entrenar con ella para siempre. La progresión automática, que te propone la carga de cada serie, es parte de PRO.": "A preset routine based on your training days, exercise swaps, session, cardio and sport logging, advanced metrics (performance, strength level by exercise and muscle group, estimated 1RM and personal bests), weekly volume, a weekly report and backups. It is not a demo: you can train with it forever. Automatic progression, which suggests the load for every set, is part of PRO.",
  "¿Tengo que apuntar todo lo que como?": "Do I have to log everything I eat?",
  "No. Puedes llevar tu plan solo con tu peso, seguir un objetivo de calorías sin apuntar nada o, si te ayuda, registrar tus comidas. Puedes cambiar de forma cuando quieras.": "No. You can follow your plan with just your weight, follow a calorie target without logging anything or, if it helps, log your meals. You can switch whenever you want.",
  "El registro de comidas es una función PRO y va unido a un objetivo de calorías. Trae alimentos y platos habituales, sin marcas ni lector de códigos de barras, y te deja crear los tuyos y guardar recetas. Funciona sin conexión y lo que apuntas se queda en tu móvil.": "The food log is a PRO feature and goes with a calorie target. It comes with everyday foods and dishes, without brands or a barcode scanner, and lets you create your own and save recipes. It works offline and what you log stays on your phone.",
  "¿Cómo pongo los widgets en la pantalla de inicio?": "How do I add the widgets to my home screen?",
  "En Android, mantén pulsado un hueco libre de la pantalla de inicio, toca «Widgets», busca TrueLift y arrastra el que quieras a su sitio. También puedes añadirlos desde la app: «Comidas de hoy», en el menú del registro de comidas, y «Tu semana», en Ajustes, donde además eliges su diseño.": "On Android, press and hold an empty spot on your home screen, tap “Widgets”, look for TrueLift and drag the one you want into place. You can also add them from the app: “Today’s meals”, in the food log menu, and “Your week”, in Settings, where you also choose its design.",
  "«Tu semana» es gratis. «Comidas de hoy» es parte de PRO y necesita un objetivo de calorías. Ten en cuenta que lo que enseñan queda a la vista de quien mire tu teléfono.": "“Your week” is free. “Today’s meals” is part of PRO and needs a calorie target. Bear in mind that what they show is visible to anyone who looks at your phone.",
  "Informe semanal con dos figuras del cuerpo: los músculos que pedía tu rutina y los que has entrenado, con las series de cada grupo": "Weekly report with two body figures: the muscles your routine asked for and the ones you trained, with the sets for each group",
  "Buscador del registro de comidas con los resultados y las calorías de cada alimento": "Food log search with the results and the calories of each food",
  "Cantidad de un alimento en gramos, con sus calorías y sus macros antes de añadirlo": "Amount of a food in grams, with its calories and macros before adding it",
  "Registro de comidas de hoy: calorías que llevas frente a tu objetivo, macros del día y alimentos del desayuno": "Today’s food log: calories so far against your target, macros for the day and breakfast foods",
  "Informe Cómo va tu dieta: las calorías de cada día de la semana, repartidas en macros, frente a tu objetivo": "How your diet is going report: calories for each day of the week, split into macros, against your target",
  "Hidratos según el entreno: calorías e hidratos del día de entreno y del día de descanso, con el deslizador de la diferencia y los días de la semana": "Carbs around training: calories and carbs for training days and rest days, with the slider for the gap and the days of the week",
  "Lo que esperaba la app frente a lo que ha pasado: calorías al día, cambio de peso y gasto": "What the app expected against what happened: calories a day, weight change and energy burn",
  "Widget Comidas de hoy: calorías y macros del día, buscador, la comida que toca y botones para añadir alimentos": "Today’s meals widget: calories and macros for the day, search, the next meal and buttons to add foods",
  "Widget Tu semana: anillos de fuerza, pasos y cardio de la semana y las calorías de hoy": "Your week widget: rings for the week’s strength, steps and cardio, plus today’s calories",
  "Diseños del widget Tu semana": "Your week widget designs",
  "App de fuerza e hipertrofia con métricas avanzadas gratis: rendimiento, nivel de fuerza, 1RM estimado y volumen semanal. Con PRO, decide cuánto peso cargar en cada serie y lleva tu nutrición, con registro de comidas. Sin anuncios, sin cuenta y offline.": "Strength and hypertrophy app with free advanced metrics: performance, strength level, estimated 1RM and weekly volume. With PRO, it decides how much weight to load on every set and handles your nutrition, with a food log. No ads, no account and offline."
};

const normaliseTranslationKey = (value) => value.replace(/\s+/g, " ").trim();
const originalText = new WeakMap();
const originalAttributes = new WeakMap();
const originalMetadata = {
  title: document.title,
  description: document.querySelector('meta[name="description"]')?.content || "",
  ogTitle: document.querySelector('meta[property="og:title"]')?.content || "",
  ogDescription: document.querySelector('meta[property="og:description"]')?.content || ""
};

function translatedValue(value, language) {
  const translations = language === "en"
    ? englishTranslations
    : language === "pt-BR"
      ? (typeof portugueseTranslations !== "undefined" ? portugueseTranslations : null)
      : null;
  return translations?.[normaliseTranslationKey(value)] || value;
}

function normaliseLanguage(language) {
  const value = String(language || "").toLowerCase();
  if (value === "en" || value.startsWith("en-")) return "en";
  if (value === "pt" || value.startsWith("pt-")) return "pt-BR";
  return "es";
}

// Las capturas viven en capturas/<idioma>/<nombre>.jpg, o con la extensión que diga
// data-shot-ext (los widgets van en webp, con las esquinas transparentes). Si una
// captura solo existe en algunos idiomas (data-shot-langs en la figura), se oculta
// en los demás.
const screenshotFolders = {
  es: "capturas/es",
  en: "capturas/en",
  "pt-BR": "capturas/pt-BR"
};

function setScreenshotLanguage(language) {
  document.querySelectorAll("img[data-shot]").forEach((image) => {
    const figure = image.closest("figure");
    const restricted = figure?.dataset.shotLangs;
    if (restricted) {
      const hasLanguage = restricted.split(/\s+/).includes(language);
      figure.hidden = !hasLanguage;
      if (!hasLanguage) return;
    }
    const source = `${screenshotFolders[language]}/${image.dataset.shot}.${image.dataset.shotExt || "jpg"}`;
    if (image.getAttribute("src") !== source) image.setAttribute("src", source);
  });
}

function setPageLanguage(language, { updateUrl = false } = {}) {
  const selectedLanguage = normaliseLanguage(language);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest("script, style")
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    }
  });

  let textNode = walker.nextNode();
  while (textNode) {
    if (!originalText.has(textNode)) originalText.set(textNode, textNode.nodeValue || "");
    const source = originalText.get(textNode) || "";
    const key = normaliseTranslationKey(source);
    const translation = translatedValue(key, selectedLanguage);
    if (key && translation !== key) {
      const leading = source.match(/^\s*/)?.[0] || "";
      const trailing = source.match(/\s*$/)?.[0] || "";
      textNode.nodeValue = `${leading}${translation}${trailing}`;
    } else {
      textNode.nodeValue = source;
    }
    textNode = walker.nextNode();
  }

  document.querySelectorAll("[aria-label], [alt], [data-label]").forEach((element) => {
    if (!originalAttributes.has(element)) {
      const values = {};
      ["aria-label", "alt", "data-label"].forEach((name) => {
        if (element.hasAttribute(name)) values[name] = element.getAttribute(name) || "";
      });
      originalAttributes.set(element, values);
    }
    const values = originalAttributes.get(element);
    Object.entries(values).forEach(([name, value]) => {
      element.setAttribute(name, translatedValue(value, selectedLanguage));
    });
  });

  document.title = translatedValue(originalMetadata.title, selectedLanguage);
  const metadata = [
    ['meta[name="description"]', originalMetadata.description],
    ['meta[property="og:title"]', originalMetadata.ogTitle],
    ['meta[property="og:description"]', originalMetadata.ogDescription]
  ];
  metadata.forEach(([selector, source]) => {
    const element = document.querySelector(selector);
    if (element && source) element.setAttribute("content", translatedValue(source, selectedLanguage));
  });

  document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.getAttribute("data-language") === selectedLanguage));
  });

  const privacyPages = {
    es: "privacidad.html",
    en: "privacy.html",
    "pt-BR": "privacidade.html"
  };
  document.querySelectorAll("[data-privacy-link]").forEach((link) => {
    link.setAttribute("href", privacyPages[selectedLanguage]);
  });

  const manualFiles = {
    es: "Manual_TrueLift.pdf",
    en: "Manual_TrueLift_EN.pdf",
    "pt-BR": "Manual_TrueLift_PT-BR.pdf"
  };
  document.querySelectorAll("a[data-manual-download]").forEach((link) => {
    const manualFile = manualFiles[selectedLanguage];
    link.setAttribute("href", manualFile);
    link.setAttribute("download", manualFile);
  });

  // Contenido que solo existe en algunos idiomas (p. ej. el enlace a la guía de nutrición).
  document.querySelectorAll("[data-only-langs]").forEach((element) => {
    element.hidden = !element.dataset.onlyLangs.split(/\s+/).includes(selectedLanguage);
  });

  setScreenshotLanguage(selectedLanguage);

  try {
    localStorage.setItem("truelift-language", selectedLanguage);
  } catch (_) {
    // El selector funciona igual aunque no haya almacenamiento.
  }

  if (updateUrl && window.history?.replaceState) {
    const url = new URL(window.location.href);
    if (selectedLanguage !== "es") url.searchParams.set("lang", selectedLanguage);
    else url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);
  }
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    setPageLanguage(button.getAttribute("data-language") || "es", { updateUrl: true });
  });
});

const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
let storedLanguage = "";
try {
  storedLanguage = localStorage.getItem("truelift-language") || "";
} catch (_) {
  storedLanguage = "";
}
const browserLanguage = navigator.languages?.find((language) => language.toLowerCase().startsWith("pt")) || "";
setPageLanguage(requestedLanguage || storedLanguage || browserLanguage || "es");

// La cabecera es pegajosa y la navegación se desplaza en horizontal cuando no
// cabe, así que no hace falta ni menú desplegable ni CTA fija en móvil.

// Aparición suave al hacer scroll
const revealTargets = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealTargets.length && "IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

// Los CTA genéricos ofrecen ambas tiendas sin JS y en escritorio.
// En móviles llevan directamente a la tienda del dispositivo.
function isAppleMobileDevice() {
  const userAgent = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/.test(userAgent)) return true;
  // iPadOS 13+ se identifica como Macintosh, pero sí tiene pantalla táctil.
  return /Macintosh/.test(userAgent) && navigator.maxTouchPoints > 1;
}

const mobileStore = isAppleMobileDevice() ? "ios" : /Android/i.test(navigator.userAgent || "") ? "android" : null;
if (mobileStore) {
  document.querySelectorAll("a[data-store-cta]").forEach((link) => {
    const destination = link.getAttribute(`data-store-${mobileStore}`);
    if (destination) link.setAttribute("href", destination);
  });
}

// Comparador antes/después del planificador de temporada. Es un input range
// transparente encima de las dos imágenes: funciona con ratón, dedo y teclado,
// y sin JavaScript se queda en el 50 %.
document.querySelectorAll("[data-compare]").forEach((compare) => {
  const range = compare.querySelector("[data-compare-range]");
  const stage = compare.querySelector(".season-compare-stage");
  if (!range || !stage) return;
  const update = () => stage.style.setProperty("--split", `${range.value}%`);
  let hintFrame = 0;
  const stopHint = () => cancelAnimationFrame(hintFrame);
  range.addEventListener("input", update);
  range.addEventListener("pointerdown", stopHint);
  range.addEventListener("keydown", stopHint);
  update();

  // Al entrar en pantalla por primera vez, la cortina hace un vaivén corto para
  // que se entienda que se puede deslizar.
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;
  const hintObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    hintObserver.disconnect();
    const keys = [50, 80, 20, 50];
    const duration = 2400;
    let start = 0;
    const step = (time) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      const segment = Math.min(Math.floor(progress * 3), 2);
      const local = progress * 3 - segment;
      const eased = local < 0.5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;
      range.value = String(Math.round(keys[segment] + (keys[segment + 1] - keys[segment]) * eased));
      update();
      if (progress < 1) hintFrame = requestAnimationFrame(step);
    };
    hintFrame = requestAnimationFrame(step);
  }, { threshold: 0.6 });
  hintObserver.observe(stage);
});

// Vídeos de récord y nivel: se reproducen en bucle y sin sonido solo mientras
// están a la vista. Con movimiento reducido no arrancan solos: se muestran los
// controles nativos para que la persona decida.
const autoplayVideos = document.querySelectorAll("video[data-autoplay]");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  autoplayVideos.forEach((video) => {
    video.controls = true;
    video.preload = "metadata";
  });
} else if (autoplayVideos.length) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {
            video.controls = true;
          });
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.35 }
  );
  autoplayVideos.forEach((video) => videoObserver.observe(video));
}

document.querySelectorAll("[data-sound]").forEach((button) => {
  const video = button.closest(".clip")?.querySelector("video");
  if (!video) return;
  button.addEventListener("click", () => {
    const enable = video.muted;
    // Solo suena un vídeo a la vez.
    if (enable) {
      document.querySelectorAll("[data-sound]").forEach((other) => {
        const otherVideo = other.closest(".clip")?.querySelector("video");
        if (otherVideo && otherVideo !== video) {
          otherVideo.muted = true;
          other.setAttribute("aria-pressed", "false");
        }
      });
    }
    video.muted = !enable;
    button.setAttribute("aria-pressed", String(enable));
    if (enable) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  });
});
