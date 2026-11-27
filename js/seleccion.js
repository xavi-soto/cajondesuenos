/* El Cajón de Sueños · SELECCIÓN DEL CAJÓN */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var elegidos = window.CAJON_LIBROS.filter(function (l) { return l.seleccion; });

  document.getElementById("elegidos").innerHTML = elegidos.map(function (l) {
    var tema = window.CAJON_TEMAS[l.tema], nivel = window.CAJON_NIVELES[l.nivel];
    return '<li><article class="elegido">' +
      '<a class="elegido__portada" href="' + C.enlaceLibro(l) + '" tabindex="-1" aria-hidden="true">' + C.portadaHTML(l) + '</a>' +
      '<div class="elegido__info">' +
        '<h3><a href="' + C.enlaceLibro(l) + '">' + e(l.titulo) + '</a></h3>' +
        '<p>' + e(l.autor) + ' · ' + C.edad(l.edadMin, l.edadMax) + '</p>' +
        '<ul class="tarjeta__meta"><li>' + C.icono(tema.icono) + e(tema.nombre) + '</li><li>' + C.icono(nivel.icono) + e(nivel.nombre) + '</li></ul>' +
        '<p class="elegido__gancho">' + e(l.gancho) + '</p>' +
        '<p class="elegido__motivo"><b>Por qué lo elegimos</b>' + e(l.motivoSeleccion) + '</p>' +
        '<div class="elegido__pie"><span class="tarjeta__precio">' + C.precio(l.precio) + '</span><span class="tarjeta__acciones">' + C.botonCarritoHTML(l) + C.botonWhatsappHTML(l) + C.botonGuardarHTML(l) + '</span></div>' +
      '</div>' +
    '</article></li>';
  }).join("");
})();
