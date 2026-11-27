/* ==========================================================================
   El Cajón de Sueños · CATÁLOGO DE EJEMPLO
   ⚠ TODOS los títulos y autores son INVENTADOS para la maqueta.
   Sustituye cada objeto por un libro real manteniendo los mismos campos.

   CAMPOS
   id              texto único, sin espacios ni tildes (se usa en la URL: libro.html?id=…)
   titulo, autor   texto
   edadMin/edadMax número entre 8 y 12
   tema            "aventura" | "misterio" | "fantasia" | "comic" | "primeras-novelas" | "curiosidades"
   nivel           "empieza" (empieza a leer solo) | "soltura" (lee con soltura)
   precio          número en euros (14.9 → "14,90 €")
   paginas         número
   formato         texto ("tapa blanda", "tapa dura", "cómic tapa dura"…)
   seleccion       true/false → sello "Selección del Cajón"
   motivoSeleccion VOZ FAMILIA: por qué lo elegimos (vacío si seleccion = false)
   gancho          VOZ LECTOR: una frase que da ganas de abrirlo
   teGustaraSi     VOZ LECTOR: 2-3 rasgos ("te encantan los mapas")
   siTeGusto       ids de otros libros de este catálogo ("Si te gustó X, prueba este")
   animo           para el Cajón: "reir" | "aventura" | "misterio" | "emocion" | "aprender"
   colorPortada /
   colorTexto      usa SOLO estos pares (contraste AA comprobado):
                     #3DB499 + #1E1A2B   verde / tinta
                     #ED6C64 + #1E1A2B   coral / tinta
                     #5F4895 + #FFF7EA   morado / papel
                     #F7C548 + #1E1A2B   sol / tinta
                     #5F4895 + #F7C548   morado / sol (solo títulos grandes y autor en negrita: 4,58)
                     #1D7562 + #FFF7EA   verde oscuro / papel
                     #B23A33 + #FFF7EA   coral oscuro / papel
                     #D5F0E8 + #1E1A2B   menta / tinta
                     #FBDCD8 + #1E1A2B   rosa / tinta
                     #E4DDF4 + #5F4895   lila / morado
   novedad         true/false → bloque "Novedades" de la home
   ilustracion     ruta a la portada real (p. ej. "img/portadas/faro.jpg"); "" = marcador CSS
   ========================================================================== */

window.CAJON_LIBROS = [
  {
    id: "faro-al-reves",
    titulo: "El faro que contaba al revés",
    autor: "Nora Vidalta",
    edadMin: 9, edadMax: 12,
    tema: "misterio",
    nivel: "soltura",
    precio: 14.9, paginas: 176, formato: "tapa blanda",
    seleccion: true,
    motivoSeleccion: "Un misterio con las pistas justas: el lector puede resolverlo antes que la protagonista, y eso engancha mucho.",
    gancho: "Cada noche el faro parpadea un número distinto. Y alguien en el pueblo sabe por qué.",
    teGustaraSi: ["Te gusta resolver acertijos", "Te fijas en los detalles que nadie ve"],
    siTeGusto: ["sombras-barrio-alto", "biblioteca-medianoche"],
    animo: ["misterio"],
    colorPortada: "#5F4895", colorTexto: "#F7C548",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "capitana-nu",
    titulo: "Capitana Ñu y la isla sin mapa",
    autor: "Bruno Larrieta",
    edadMin: 8, edadMax: 10,
    tema: "aventura",
    nivel: "empieza",
    precio: 12.5, paginas: 112, formato: "tapa dura",
    seleccion: true,
    motivoSeleccion: "Capítulos cortos y mucho ritmo: ideal para quien empieza a leer solo y necesita llegar al final con ganas de más.",
    gancho: "Una isla que no sale en ningún mapa, una capitana sin barco y una tripulación de tres. ¿Qué podría salir mal?",
    teGustaraSi: ["Te encantan los mapas y los tesoros", "Te ríes con los planes que salen fatal"],
    siTeGusto: ["botas-siete-charcos", "brujula-rota"],
    animo: ["aventura", "reir"],
    colorPortada: "#3DB499", colorTexto: "#1E1A2B",
    novedad: true,
    ilustracion: ""
  },
  {
    id: "dragona-petra",
    titulo: "Los martes de la dragona Petra",
    autor: "Alma Quiroga",
    edadMin: 8, edadMax: 9,
    tema: "primeras-novelas",
    nivel: "empieza",
    precio: 10.9, paginas: 96, formato: "tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Petra solo puede escupir fuego los martes. El resto de la semana, escupe confeti.",
    teGustaraSi: ["Te gustan los dragones con problemas raros", "Quieres un libro que te haga reír en voz alta"],
    siTeGusto: ["fondo-del-sofa"],
    animo: ["reir"],
    colorPortada: "#FBDCD8", colorTexto: "#1E1A2B",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "lupa-y-chincheta",
    titulo: "Lupa y Chincheta, detectives de bolsillo",
    autor: "Cata Ruybal",
    edadMin: 8, edadMax: 10,
    tema: "comic",
    nivel: "empieza",
    precio: 13.95, paginas: 64, formato: "cómic tapa dura",
    seleccion: true,
    motivoSeleccion: "Viñetas claras y mucho humor: perfecto para lectores a los que les cuesta arrancar con páginas llenas de texto.",
    gancho: "Son tan pequeños que caben en un bolsillo. Por eso nadie sospecha de ellos.",
    teGustaraSi: ["Te gustan los cómics de detectives", "Prefieres historias rápidas y con chistes"],
    siTeGusto: ["faro-al-reves", "brujula-rota"],
    animo: ["reir", "misterio"],
    colorPortada: "#F7C548", colorTexto: "#1E1A2B",
    novedad: true,
    ilustracion: ""
  },
  {
    id: "hablar-con-calamares",
    titulo: "Manual para hablar con calamares (y otros bichos raros del mar)",
    autor: "Iris Mendaña",
    edadMin: 9, edadMax: 12,
    tema: "curiosidades",
    nivel: "soltura",
    precio: 18.5, paginas: 128, formato: "tapa dura ilustrada",
    seleccion: true,
    motivoSeleccion: "Divulgación rigurosa con un tono divertidísimo. Se puede leer a saltos y siempre deja una pregunta nueva.",
    gancho: "Hay animales que brillan en la oscuridad para hacer amigos. Este libro te lo cuenta todo.",
    teGustaraSi: ["Haces preguntas que los mayores no saben contestar", "Te flipan los animales raros"],
    siTeGusto: ["inventos-desastrosos"],
    animo: ["aprender"],
    colorPortada: "#1D7562", colorTexto: "#FFF7EA",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "bosque-relojes",
    titulo: "El bosque donde se paran los relojes",
    autor: "Leo Arrabal",
    edadMin: 10, edadMax: 12,
    tema: "fantasia",
    nivel: "soltura",
    precio: 16.9, paginas: 224, formato: "tapa blanda",
    seleccion: true,
    motivoSeleccion: "Fantasía con capas: se lee como una aventura y deja pensando en el tiempo, la amistad y hacerse mayor.",
    gancho: "Al cruzar el bosque, el tiempo se detiene. El problema es que Mara tiene que volver antes de la cena.",
    teGustaraSi: ["Te gustan los mundos mágicos con reglas propias", "Te quedas pensando en un libro después de cerrarlo"],
    siTeGusto: ["robots-estornudar", "biblioteca-medianoche"],
    animo: ["emocion", "aventura"],
    colorPortada: "#5F4895", colorTexto: "#FFF7EA",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "sombras-barrio-alto",
    titulo: "Nadie tiene sombra en el barrio Alto",
    autor: "Teo Saldaña",
    edadMin: 10, edadMax: 12,
    tema: "misterio",
    nivel: "soltura",
    precio: 15.5, paginas: 192, formato: "tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Una mañana, nadie en el barrio Alto tiene sombra. Bueno, nadie excepto Lucas.",
    teGustaraSi: ["Te gustan los misterios un poco inquietantes", "Te encantan los giros finales"],
    siTeGusto: ["faro-al-reves"],
    animo: ["misterio"],
    colorPortada: "#1D7562", colorTexto: "#FFF7EA",
    novedad: true,
    ilustracion: ""
  },
  {
    id: "fondo-del-sofa",
    titulo: "Expedición al fondo del sofá",
    autor: "Martina Belloch",
    edadMin: 8, edadMax: 9,
    tema: "primeras-novelas",
    nivel: "empieza",
    precio: 11.5, paginas: 88, formato: "tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Allí abajo hay monedas, migas… y una civilización entera que nadie ha descubierto.",
    teGustaraSi: ["Te imaginas mundos diminutos en todas partes", "Te gustan los capítulos cortos"],
    siTeGusto: ["dragona-petra", "capitana-nu"],
    animo: ["reir", "aventura"],
    colorPortada: "#D5F0E8", colorTexto: "#1E1A2B",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "brujula-rota",
    titulo: "Brújula Rota y los piratas del aire",
    autor: "Lúa Ferreiro",
    edadMin: 9, edadMax: 12,
    tema: "comic",
    nivel: "soltura",
    precio: 14.95, paginas: 96, formato: "cómic tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Una pirata con una brújula que siempre señala lo que más deseas. Lástima que esté rota.",
    teGustaraSi: ["Te gustan los barcos voladores", "Lees cómics de un tirón"],
    siTeGusto: ["capitana-nu", "lupa-y-chincheta"],
    animo: ["aventura"],
    colorPortada: "#ED6C64", colorTexto: "#1E1A2B",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "robots-estornudar",
    titulo: "Los robots no saben estornudar",
    autor: "Pau Cendrero",
    edadMin: 9, edadMax: 11,
    tema: "fantasia",
    nivel: "empieza",
    precio: 13.9, paginas: 120, formato: "tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "R-7 quiere ser como los humanos. Empezando por algo muy difícil: estornudar.",
    teGustaraSi: ["Te gustan los robots con sentimientos", "Quieres reír y emocionarte a la vez"],
    siTeGusto: ["bosque-relojes"],
    animo: ["emocion", "reir"],
    colorPortada: "#E4DDF4", colorTexto: "#5F4895",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "botas-siete-charcos",
    titulo: "Las botas de siete charcos",
    autor: "Inés Garrigós",
    edadMin: 8, edadMax: 10,
    tema: "aventura",
    nivel: "empieza",
    precio: 12.9, paginas: 128, formato: "tapa dura",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Con estas botas, cada charco es una puerta a otro lugar. Hoy toca saltar al número siete.",
    teGustaraSi: ["Te encanta saltar en los charcos", "Te gustan los viajes a lugares imposibles"],
    siTeGusto: ["capitana-nu", "exploradora-azoteas"],
    animo: ["aventura"],
    colorPortada: "#B23A33", colorTexto: "#FFF7EA",
    novedad: true,
    ilustracion: ""
  },
  {
    id: "exploradora-azoteas",
    titulo: "Diario de una exploradora de azoteas",
    autor: "Valeria Montsant",
    edadMin: 10, edadMax: 12,
    tema: "aventura",
    nivel: "soltura",
    precio: 15.9, paginas: 208, formato: "tapa blanda",
    seleccion: true,
    motivoSeleccion: "Una protagonista curiosa y valiente que convierte lo cotidiano en aventura. El formato diario lo hace muy cercano.",
    gancho: "Desde las azoteas, la ciudad es otra: hay gatos, palomas mensajeras y un secreto en la chimenea del 14.",
    teGustaraSi: ["Te gusta escribir tu propio diario", "Sueñas con explorar tu ciudad"],
    siTeGusto: ["botas-siete-charcos", "sombras-barrio-alto"],
    animo: ["aventura", "emocion"],
    colorPortada: "#3DB499", colorTexto: "#1E1A2B",
    novedad: false,
    ilustracion: ""
  },
  {
    id: "inventos-desastrosos",
    titulo: "Enciclopedia de inventos desastrosos del profesor Retamar",
    autor: "Hugo Retamar",
    edadMin: 8, edadMax: 12,
    tema: "curiosidades",
    nivel: "empieza",
    precio: 17.9, paginas: 144, formato: "tapa dura ilustrada",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "El paraguas de chocolate. Los zapatos con muelles. La tostadora voladora. Ninguno funcionó. Todos son geniales.",
    teGustaraSi: ["Te encanta desmontar cosas para ver cómo funcionan", "Te gustan los datos raros para contar en el recreo"],
    siTeGusto: ["hablar-con-calamares"],
    animo: ["reir", "aprender"],
    colorPortada: "#F7C548", colorTexto: "#1E1A2B",
    novedad: true,
    ilustracion: ""
  },
  {
    id: "biblioteca-medianoche",
    titulo: "La biblioteca que cerraba a medianoche",
    autor: "Sara Ondarreta",
    edadMin: 9, edadMax: 11,
    tema: "misterio",
    nivel: "empieza",
    precio: 13.5, paginas: 136, formato: "tapa blanda",
    seleccion: false,
    motivoSeleccion: "",
    gancho: "Si te quedas dentro cuando suena la campana, los libros empiezan a hablar. Y uno de ellos miente.",
    teGustaraSi: ["Te gustan las bibliotecas con secretos", "Quieres un misterio que no dé demasiado miedo"],
    siTeGusto: ["faro-al-reves", "bosque-relojes"],
    animo: ["misterio", "emocion"],
    colorPortada: "#E4DDF4", colorTexto: "#5F4895",
    novedad: false,
    ilustracion: ""
  }
];

/* Etiquetas legibles para temas, niveles y ánimos (icono del sprite incluido) */
window.CAJON_TEMAS = {
  "aventura":         { nombre: "Aventura",         icono: "brujula" },
  "misterio":         { nombre: "Misterio",         icono: "lupa" },
  "fantasia":         { nombre: "Fantasía",         icono: "destello" },
  "comic":            { nombre: "Cómic",            icono: "vineta" },
  "primeras-novelas": { nombre: "Primeras novelas", icono: "brote" },
  "curiosidades":     { nombre: "Curiosidades",     icono: "bombilla" }
};

window.CAJON_NIVELES = {
  "empieza": { nombre: "Empiezo a leer solo", icono: "nivel-empieza" },
  "soltura": { nombre: "Leo con soltura",     icono: "nivel-soltura" }
};

window.CAJON_ANIMOS = {
  "reir":     { nombre: "Quiero reír",                icono: "reir" },
  "aventura": { nombre: "Quiero una aventura",        icono: "brujula" },
  "misterio": { nombre: "Quiero un misterio",         icono: "lupa" },
  "emocion":  { nombre: "Quiero emocionarme",         icono: "corazon" },
  "aprender": { nombre: "Quiero aprender algo raro",  icono: "bombilla" }
};
