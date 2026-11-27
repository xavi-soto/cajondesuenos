/* ==========================================================================
   El Cajón de Sueños · UTILIDADES COMUNES
   Requiere: js/iconos.js (Cajon.icono) y, para portadas, data/libros.js
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon = window.Cajon || {};

  /* Escapa texto antes de meterlo en HTML */
  C.escapar = function (texto) {
    return String(texto)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* 14.9 → "14,90 €" */
  C.precio = function (n) {
    return n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  };

  /* 8,10 → "8-10 años" */
  C.edad = function (min, max) {
    return min === max ? min + " años" : min + "-" + max + " años";
  };

  C.libroPorId = function (id) {
    var lista = window.CAJON_LIBROS || [];
    for (var i = 0; i < lista.length; i++) if (lista[i].id === id) return lista[i];
    return null;
  };

  /* Portada marcador. La portada es decorativa: el título y el autor reales
     van siempre en el texto de la tarjeta o ficha, así que aquí aria-hidden. */
  C.portadaHTML = function (libro) {
    var e = C.escapar;
    var tema = (window.CAJON_TEMAS || {})[libro.tema] || { icono: "libro" };
    var estilo = "--pt-fondo:" + e(libro.colorPortada) + ";--pt-texto:" + e(libro.colorTexto);
    var interior;

    if (libro.ilustracion) {
      /* ILUSTRACIÓN: portada real del libro (proporción 2:3) */
      interior = '<img class="portada__imagen" src="' + e(libro.ilustracion) + '" alt="" loading="lazy">';
    } else {
      interior =
        C.icono(tema.icono, "portada__motivo") +
        '<span class="portada__contenido">' +
          '<span class="portada__titulo">' + e(libro.titulo) + '</span>' +
          '<span class="portada__autor">' + e(libro.autor) + '</span>' +
        '</span>';
    }

    return '<div class="portada" style="' + estilo + '" aria-hidden="true" data-ilustracion="portada-' + e(libro.id) + '">' +
      interior + '</div>';
  };

  C.enlaceLibro = function (libro) { return "libro.html?id=" + encodeURIComponent(libro.id); };

  /* Botón "Guardar en mi lista". variante: "estrella" (redondo) o "texto" */
  C.botonGuardarHTML = function (libro, variante) {
    var e = C.escapar;
    var guardado = C.lista ? C.lista.tiene(libro.id) : false;
    if (variante === "texto") {
      return '<button type="button" class="boton boton--secundario" data-guardar="' + e(libro.id) + '" aria-pressed="' + guardado + '">' +
        C.icono("estrella") + '<span data-guardar-texto>' + (guardado ? "En mi lista" : "Guardar en mi lista") + '</span></button>';
    }
    return '<button type="button" class="estrella" data-guardar="' + e(libro.id) + '" aria-pressed="' + guardado + '" ' +
      'aria-label="Guardar «' + e(libro.titulo) + '» en mi lista">' + C.icono("estrella") + '</button>';
  };

  /* Botón "Añadir al carrito" (DEMOSTRACIÓN: no se cobra nada).
     variante: "redondo" (icono, en tarjetas) o "texto" (ficha, Cajón) */
  C.botonCarritoHTML = function (libro, variante) {
    var e = C.escapar;
    if (variante === "texto") {
      return '<button type="button" class="boton" data-carrito-anadir="' + e(libro.id) + '">' +
        C.icono("bolsa") + 'Añadir al carrito</button>';
    }
    return '<button type="button" class="boton-carrito" data-carrito-anadir="' + e(libro.id) + '" ' +
      'aria-label="Añadir «' + e(libro.titulo) + '» al carrito">' + C.icono("bolsa") + '</button>';
  };

  /* Botón "Preguntar por WhatsApp": abre un aviso con la consulta preparada.
     variante: "redondo" (icono, en tarjetas) o "texto" (ficha) */
  C.botonWhatsappHTML = function (libro, variante) {
    var e = C.escapar;
    if (variante === "texto") {
      return '<button type="button" class="boton boton--whatsapp" data-whatsapp="' + e(libro.id) + '">' +
        C.icono("chat") + 'Pregunta por WhatsApp</button>';
    }
    return '<button type="button" class="boton-whatsapp" data-whatsapp="' + e(libro.id) + '" ' +
      'aria-label="Preguntar por «' + e(libro.titulo) + '» por WhatsApp">' + C.icono("chat") + '</button>';
  };

  /* NÚMERO DE WHATSAPP DE LA LIBRERÍA
     Pon aquí el número real con prefijo de país y sin espacios ni "+" (p. ej. "34600123456").
     Mientras esté vacío, el botón solo muestra cómo funcionará (maqueta). */
  C.WHATSAPP = "";

  /* Envío de la tienda (maqueta) */
  C.ENVIO = 3.9;            /* envío a casa */
  C.ENVIO_GRATIS = 35;      /* gratis a partir de este importe */

  /* Tarjeta de libro para las rejillas (va dentro de un <li>) */
  C.tarjetaHTML = function (libro, nivelTitulo) {
    var e = C.escapar, h = nivelTitulo || "h3";
    var tema = window.CAJON_TEMAS[libro.tema], nivel = window.CAJON_NIVELES[libro.nivel];
    return '<article class="tarjeta">' +
      '<a class="tarjeta__enlace" href="' + C.enlaceLibro(libro) + '">' +
        C.portadaHTML(libro) +
        '<' + h + ' class="tarjeta__titulo">' + e(libro.titulo) + '</' + h + '>' +
        (libro.seleccion ? '<span class="sello">' + C.icono("estrella") + 'Selección<span class="visualmente-oculto"> del Cajón</span></span>' : '') +
      '</a>' +
      '<p class="tarjeta__autor">' + e(libro.autor) + '</p>' +
      '<ul class="tarjeta__meta">' +
        '<li>' + C.icono(tema.icono) + e(tema.nombre) + '</li>' +
        '<li>' + C.icono(nivel.icono) + e(nivel.nombre) + '</li>' +
        '<li>' + C.edad(libro.edadMin, libro.edadMax) + '</li>' +
      '</ul>' +
      '<div class="tarjeta__pie"><span class="tarjeta__precio">' + C.precio(libro.precio) + '</span>' +
        '<span class="tarjeta__acciones">' + C.botonCarritoHTML(libro) + C.botonWhatsappHTML(libro) + C.botonGuardarHTML(libro) + '</span></div>' +
    '</article>';
  };

  C.rejillaHTML = function (libros, nivelTitulo) {
    return libros.map(function (l) { return '<li>' + C.tarjetaHTML(l, nivelTitulo) + '</li>'; }).join("");
  };

  /* Fecha de taller → partes legibles */
  C.fechaTaller = function (iso) {
    var f = new Date(iso + "T12:00:00");
    var mesLargo = f.toLocaleDateString("es-ES", { month: "long", year: "numeric" });
    return {
      dia: f.getDate(),
      mes: f.toLocaleDateString("es-ES", { month: "short" }).replace(".", ""),
      mesLargo: mesLargo.charAt(0).toUpperCase() + mesLargo.slice(1),   /* «Diciembre de 2026» */
      semana: f.toLocaleDateString("es-ES", { weekday: "long" }),
      completa: f.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })
    };
  };

  /* Tarjeta de taller. compacto = true → en la home, enlaza a la agenda */
  C.tallerHTML = function (t, compacto) {
    var e = C.escapar;
    var tipo = window.CAJON_TIPOS_TALLER[t.tipo], f = C.fechaTaller(t.fecha);
    var pocas = t.plazasLibres > 0 && t.plazasLibres <= 2;
    var accion;
    if (compacto) {
      accion = '<a class="enlace-flecha" href="talleres.html#taller-' + e(t.id) + '">Ver en la agenda ' + C.icono("derecha") + '</a>';
    } else if (t.plazasLibres > 0) {
      accion = '<button type="button" class="boton" data-inscribir="' + e(t.id) + '">' + C.icono("lapiz") + 'Apuntarme</button>';
    } else {
      accion = '<button type="button" class="boton boton--secundario" data-avisadme="' + e(t.id) + '">Avisadme si queda hueco</button>';
    }
    return '<article class="taller t-' + e(t.color) + '" id="' + (compacto ? "inicio-" : "") + 'taller-' + e(t.id) + '">' +
      '<p class="taller__fecha"><span class="visualmente-oculto">' + f.completa + '</span>' +
        '<span class="taller__dia" aria-hidden="true">' + f.dia + '</span>' +
        '<span class="taller__mes" aria-hidden="true">' + f.mes + '</span>' +
        '<span class="taller__semana" aria-hidden="true">' + f.semana + '</span></p>' +
      '<div class="taller__cuerpo">' +
        '<p class="taller__tipo">' + C.icono(tipo.icono) + e(tipo.nombre) + '</p>' +
        '<h3>' + e(t.nombre) + '</h3>' +
        '<p>' + e(t.descripcionLector) + '</p>' +
        '<ul class="taller__datos">' +
          '<li>' + C.icono("reloj") + t.hora + ' · ' + t.duracion + ' min</li>' +
          '<li>' + C.icono("personas") + C.edad(t.edadMin, t.edadMax) + '</li>' +
          '<li class="' + (pocas ? "taller__plazas--pocas" : "") + '">' + C.icono(t.plazasLibres ? "check" : "cerrar") + C.plazasTexto(t) + '</li>' +
          '<li>' + (t.precio ? C.precio(t.precio) : "Gratis") + '</li>' +
        '</ul>' +
        (compacto ? '' : '<details class="taller__familias"><summary>' + C.icono("bocadillos") + 'Info para familias</summary><p>' + e(t.infoFamilia) + '</p></details>') +
        '<div class="taller__acciones">' + accion + '</div>' +
      '</div>' +
    '</article>';
  };

  C.tallerPorId = function (id) {
    var l = window.CAJON_TALLERES || [];
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  };

  C.plazasTexto = function (t) {
    if (t.plazasLibres === 0) return "Completo";
    if (t.plazasLibres === 1) return "¡Última plaza!";
    if (t.plazasLibres <= 2) return "¡Últimas " + t.plazasLibres + " plazas!";
    return "Quedan " + t.plazasLibres + " plazas";
  };
})();
