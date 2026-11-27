/* ==========================================================================
   El Cajón de Sueños · FICHA DE LIBRO (libro.html?id=…)
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var cont = document.getElementById("ficha");
  var id = new URLSearchParams(location.search).get("id");
  var libro = id ? C.libroPorId(id) : null;

  if (!libro) {
    document.title = "Libro no encontrado · El Cajón de Sueños";
    cont.innerHTML =
      '<div class="envoltura libro-no-encontrado">' +
        '<h1>Este libro se ha escondido</h1>' +
        '<p>No encontramos el libro que buscas. Quizá el enlace está mal escrito.</p>' +
        '<a class="boton boton--verde" href="libros.html">' + C.icono("libro") + 'Ver todos los libros</a>' +
      '</div>';
    return;
  }

  document.title = libro.titulo + " · El Cajón de Sueños";
  var tema = window.CAJON_TEMAS[libro.tema], nivel = window.CAJON_NIVELES[libro.nivel];

  /* "Si te gustó X, prueba este": libros de los que este es la continuación natural */
  var siTeGusto = (libro.siTeGusto || []).map(C.libroPorId).filter(Boolean);

  /* Otros que te pueden gustar: mismo tema o mismo ánimo, sin repetir */
  var otros = window.CAJON_LIBROS.filter(function (l) {
    if (l.id === libro.id) return false;
    return l.tema === libro.tema || l.animo.some(function (a) { return libro.animo.indexOf(a) !== -1; });
  }).slice(0, 4);

  var textoFamilia = libro.seleccion
    ? '<p><b>Por qué lo elegimos:</b> ' + e(libro.motivoSeleccion) + '</p>'
    : '<p>Un libro de nuestro fondo, escogido para lectores de ' + C.edad(libro.edadMin, libro.edadMax) + '.</p>';
  textoFamilia += '<p><b>Nivel lector:</b> ' + e(nivel.nombre) + '. ' +
    (libro.nivel === "empieza"
      ? "Frases claras, capítulos cortos y apoyo visual: ideal para ganar autonomía."
      : "Textos más largos y tramas con más capas, para quien ya lee con fluidez.") + '</p>' +
    '<p>¿Dudáis si es para vuestro lector? <a href="familias.html">Pedidnos una recomendación</a>.</p>';

  cont.innerHTML =
    '<article>' +
      '<div class="ficha__heroe" style="--pt-fondo:' + e(libro.colorPortada) + ';--pt-texto:' + e(libro.colorTexto) + '">' +
        '<div class="envoltura">' +
          '<nav class="ficha__migas" aria-label="Estás en"><ol>' +
            '<li><a href="libros.html">01 Libros</a></li>' +
            '<li><a href="libros.html?tema=' + libro.tema + '">' + e(tema.nombre) + '</a></li>' +
            '<li><span aria-current="page">' + e(libro.titulo) + '</span></li>' +
          '</ol></nav>' +
          '<div class="ficha__portada">' + C.portadaHTML(libro) + '</div>' +
          '<div class="ficha__principal">' +
            (libro.seleccion ? '<span class="sello">' + C.icono("estrella") + 'Selección del Cajón</span>' : '') +
            '<h1>' + e(libro.titulo) + '</h1>' +
            '<p class="ficha__autor">' + e(libro.autor) + '</p>' +
            '<p class="ficha__gancho">' + e(libro.gancho) + '</p>' +
            '<div class="ficha__compra">' +
              '<p class="ficha__precio">' + C.precio(libro.precio) + '</p>' +
              C.botonCarritoHTML(libro, "texto") +
              C.botonWhatsappHTML(libro, "texto") +
              C.botonGuardarHTML(libro, "texto") +
            '</div>' +
            '<p class="ficha__nota">¿Prefieres verlo antes de comprarlo? ' +
              '<button type="button" class="boton-texto ficha__apartar" data-lo-quiero>Te lo apartamos en la librería</button></p>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="envoltura ficha__cuerpo">' +
        '<section class="caja caja--menta" aria-labelledby="t-gustara">' +
          '<h2 id="t-gustara">Te gustará si…</h2>' +
          '<ul class="lista-check">' + libro.teGustaraSi.map(function (t) { return '<li>' + C.icono("check") + e(t) + '</li>'; }).join("") + '</ul>' +
        '</section>' +

        '<section class="caja caja--lila" aria-labelledby="t-datos">' +
          '<h2 id="t-datos">Ficha del libro</h2>' +
          '<dl class="datos">' +
            '<dt>Edad</dt><dd>' + C.edad(libro.edadMin, libro.edadMax) + '</dd>' +
            '<dt>Tema</dt><dd>' + C.icono(tema.icono) + e(tema.nombre) + '</dd>' +
            '<dt>Nivel</dt><dd>' + C.icono(nivel.icono) + e(nivel.nombre) + '</dd>' +
            '<dt>Páginas</dt><dd>' + libro.paginas + '</dd>' +
            '<dt>Formato</dt><dd>' + e(libro.formato) + '</dd>' +
            '<dt>Precio</dt><dd>' + C.precio(libro.precio) + '</dd>' +
          '</dl>' +
        '</section>' +

        (siTeGusto.length ?
        '<section class="caja" aria-labelledby="t-site">' +
          '<h2 id="t-site">¿Te gustó alguno de estos? Entonces este es para ti</h2>' +
          '<ul class="si-te-gusto">' + siTeGusto.map(function (l) {
            return '<li><a href="' + C.enlaceLibro(l) + '">' + C.portadaHTML(l) +
              '<span><small>Si te gustó</small><b>' + e(l.titulo) + '</b></span>' + C.icono("derecha") + '</a></li>';
          }).join("") + '</ul>' +
        '</section>' : '') +

        '<aside class="caja caja--familias" aria-labelledby="t-familias">' +
          '<p class="etiqueta-familias">' + C.icono("bocadillos") + 'Para familias</p>' +
          '<h2 id="t-familias">' + (libro.seleccion ? "Por qué está en la Selección" : "Lo que conviene saber") + '</h2>' +
          textoFamilia +
        '</aside>' +
      '</div>' +

      (otros.length ?
      '<section class="bloque envoltura" aria-labelledby="t-otros">' +
        '<div class="bloque__cabecera"><h2 id="t-otros">Otros que te pueden gustar</h2>' +
        '<a class="enlace-flecha" href="libros.html?tema=' + libro.tema + '">Más de ' + e(tema.nombre.toLowerCase()) + ' ' + C.icono("derecha") + '</a></div>' +
        '<div class="rejilla-cont"><ul class="rejilla-libros">' + C.rejillaHTML(otros) + '</ul></div>' +
      '</section>' : '') +
    '</article>';

  /* «Lo quiero» → diálogo con aviso y formulario de demostración */
  document.getElementById("quiero-libro").textContent = "«" + libro.titulo + "»";
  cont.querySelector("[data-lo-quiero]").addEventListener("click", function () {
    C.abrirDialogo("dialogo-quiero");
  });
})();
