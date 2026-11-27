/* El Cajón de Sueños · INICIO */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var libros = window.CAJON_LIBROS;

  /* Píldoras de ánimo: abren el Cajón con ese ánimo ya elegido */
  var colores = ["pildora--sol", "pildora--verde", "pildora--rosa", "pildora--coral", "pildora--menta"];
  document.getElementById("animos-inicio").innerHTML = Object.keys(window.CAJON_ANIMOS).map(function (k, i) {
    var a = window.CAJON_ANIMOS[k];
    return '<button type="button" class="pildora ' + colores[i % colores.length] + (i % 2 ? " pildora--susurro" : "") + '" data-abrir-cajon="' + k + '">' + C.icono(a.icono) + e(a.nombre) + '</button>';
  }).join("") + '<button type="button" class="pildora pildora--lila" data-abrir-cajon="sorpresa">' + C.icono("dado") + 'Sorpréndeme</button>';

  /* Selección del mes y novedades */
  document.getElementById("rejilla-seleccion").innerHTML =
    C.rejillaHTML(libros.filter(function (l) { return l.seleccion; }).slice(0, 4));
  document.getElementById("rejilla-novedades").innerHTML =
    C.rejillaHTML(libros.filter(function (l) { return l.novedad; }).slice(0, 4));

  /* Explora por tema: cada píldora con su color y su estilo tipográfico */
  var estilos = {
    "aventura":         "pildora--verde pildora--grito",
    "misterio":         "pildora--lila pildora--susurro",
    "fantasia":         "pildora--morado pildora--grito",
    "comic":            "pildora--sol pildora--susurro",
    "primeras-novelas": "pildora--rosa pildora--grito",
    "curiosidades":     "pildora--menta pildora--susurro"
  };
  document.getElementById("temas-inicio-lista").innerHTML = Object.keys(window.CAJON_TEMAS).map(function (t) {
    var tema = window.CAJON_TEMAS[t];
    var n = libros.filter(function (l) { return l.tema === t; }).length;
    return '<li><a class="pildora ' + estilos[t] + '" href="libros.html?tema=' + t + '">' + C.icono(tema.icono) + e(tema.nombre) +
      '<span class="visualmente-oculto">, ' + n + ' libros</span></a></li>';
  }).join("");

  /* Próximos talleres (los dos primeros a partir de hoy) */
  var hoy = new Date().toISOString().slice(0, 10);
  var proximos = window.CAJON_TALLERES.filter(function (t) { return t.fecha >= hoy; }).slice(0, 2);
  if (!proximos.length) proximos = window.CAJON_TALLERES.slice(-2);
  document.getElementById("talleres-proximos").innerHTML = proximos.map(function (t) {
    return '<li>' + C.tallerHTML(t, true) + '</li>';
  }).join("");
})();
