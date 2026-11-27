/* ==========================================================================
   El Cajón de Sueños · TALLERES DE EJEMPLO
   ⚠ Fechas, precios y plazas son de ejemplo para la maqueta.

   CAMPOS
   id                 texto único
   nombre             texto
   tipo               "club" | "comic" | "escritura" | "juego" | "ciencia"
   fecha              "AAAA-MM-DD"
   hora               "HH:MM"
   duracion           minutos
   edadMin/edadMax    8-12
   plazasTotales      número
   plazasLibres       número (0 = completo → botón "Avisadme si queda hueco")
   precio             euros (0 = gratis)
   descripcionLector  VOZ LECTOR: qué vais a hacer
   infoFamilia        VOZ FAMILIA: datos prácticos
   color              "verde" | "coral" | "morado" | "sol" | "rosa" (pares AA de tokens.css)
   destacado          true → bloque "Club del Cajón" fijo arriba
   ========================================================================== */

window.CAJON_TALLERES = [
  {
    id: "club-diciembre",
    nombre: "Club del Cajón · diciembre",
    tipo: "club",
    fecha: "2026-12-12", hora: "11:00", duracion: 90,
    edadMin: 8, edadMax: 12,
    plazasTotales: 12, plazasLibres: 4,
    precio: 8,
    descripcionLector: "Traes tu libro favorito del mes, lo defiendes como un abogado y descubres tres nuevos para leer en vacaciones.",
    infoFamilia: "Encuentro mensual en grupos reducidos, guiado por una librera. No hace falta haber leído un libro concreto. Incluye merienda.",
    color: "morado",
    destacado: true
  },
  {
    id: "comic-primera-vineta",
    nombre: "Taller de cómic: tu primera viñeta",
    tipo: "comic",
    fecha: "2026-12-19", hora: "17:30", duracion: 120,
    edadMin: 9, edadMax: 12,
    plazasTotales: 10, plazasLibres: 0,
    precio: 15,
    descripcionLector: "Inventas un personaje, le das un problema y lo cuentas en una página de cómic de verdad, con bocadillos y todo.",
    infoFamilia: "Todo el material está incluido. Cada participante se lleva su página impresa en tamaño A3.",
    color: "sol",
    destacado: false
  },
  {
    id: "detectives-biblioteca",
    nombre: "Detectives de biblioteca",
    tipo: "juego",
    fecha: "2027-01-09", hora: "11:00", duracion: 90,
    edadMin: 8, edadMax: 10,
    plazasTotales: 12, plazasLibres: 7,
    precio: 10,
    descripcionLector: "Alguien ha escondido un libro en la tienda. Sigue las pistas entre las estanterías y resuelve el caso con tu equipo.",
    infoFamilia: "Juego de pistas que trabaja la comprensión lectora sin que lo parezca. Ideal para lectores que empiezan.",
    color: "verde",
    destacado: false
  },
  {
    id: "escribe-tu-misterio",
    nombre: "Escribe tu misterio",
    tipo: "escritura",
    fecha: "2027-01-16", hora: "17:00", duracion: 120,
    edadMin: 10, edadMax: 12,
    plazasTotales: 10, plazasLibres: 2,
    precio: 15,
    descripcionLector: "Aprende los trucos de los autores de misterio: pistas falsas, sospechosos y un final que nadie ve venir.",
    infoFamilia: "Taller de escritura creativa para lectores con soltura. Se trabaja en un cuaderno que se llevan a casa.",
    color: "coral",
    destacado: false
  },
  {
    id: "club-enero",
    nombre: "Club del Cajón · enero",
    tipo: "club",
    fecha: "2027-01-23", hora: "11:00", duracion: 90,
    edadMin: 8, edadMax: 12,
    plazasTotales: 12, plazasLibres: 9,
    precio: 8,
    descripcionLector: "Primer club del año: ¿qué libro te han regalado y merece que lo lea todo el mundo?",
    infoFamilia: "Encuentro mensual en grupos reducidos, guiado por una librera. Incluye merienda.",
    color: "morado",
    destacado: false
  },
  {
    id: "ciencia-rara",
    nombre: "Ciencia rara: experimentos sacados de los libros",
    tipo: "ciencia",
    fecha: "2027-02-06", hora: "11:00", duracion: 120,
    edadMin: 8, edadMax: 11,
    plazasTotales: 12, plazasLibres: 9,
    precio: 12,
    descripcionLector: "¿Se puede hacer brillar algo como los bichos del fondo del mar? Leemos, probamos y lo comprobamos.",
    infoFamilia: "Experimentos seguros con materiales caseros. Recomendamos traer ropa que se pueda manchar.",
    color: "rosa",
    destacado: false
  }
];

window.CAJON_TIPOS_TALLER = {
  "club":      { nombre: "Club de lectura",   icono: "libro" },
  "comic":     { nombre: "Cómic",             icono: "vineta" },
  "escritura": { nombre: "Escritura",         icono: "lapiz" },
  "juego":     { nombre: "Juego de pistas",   icono: "lupa" },
  "ciencia":   { nombre: "Ciencia curiosa",   icono: "bombilla" }
};
