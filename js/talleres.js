/* ==========================================================================
   El Cajón de Sueños · TALLERES
   Agenda agrupada por meses (más legible que una cuadrícula de calendario)
   e inscripción con formulario de demostración.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var talleres = window.CAJON_TALLERES.slice().sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });

  /* ---- Club del Cajón: el próximo club destacado ---- */
  var hoy = new Date().toISOString().slice(0, 10);
  var club = talleres.filter(function (t) { return t.tipo === "club" && t.fecha >= hoy; })[0] ||
             talleres.filter(function (t) { return t.destacado; })[0];
  if (club) {
    var f = C.fechaTaller(club.fecha);
    document.getElementById("club").innerHTML =
      '<div class="club">' +
        '<div>' +
          '<p class="antetitulo">' + C.icono("estrella") + 'Cada mes</p>' +
          '<h2 id="t-club">Club del Cajón</h2>' +
          '<p>Un sábado al mes nos juntamos a hablar de libros como se habla de películas: defendiendo los favoritos, discutiendo finales y saliendo con tres ideas nuevas para leer.</p>' +
          '<p class="club__fecha">Próximo: ' + f.completa + ', ' + club.hora + ' · ' + C.plazasTexto(club) + '</p>' +
        '</div>' +
        '<a class="boton" href="#taller-' + e(club.id) + '">Ver y apuntarme ' + C.icono("derecha") + '</a>' +
      '</div>';
  }

  /* ---- Agenda por meses ---- */
  var meses = [];
  talleres.forEach(function (t) {
    var clave = t.fecha.slice(0, 7);
    var g = meses.filter(function (m) { return m.clave === clave; })[0];
    if (!g) { g = { clave: clave, nombre: C.fechaTaller(t.fecha).mesLargo, lista: [] }; meses.push(g); }
    g.lista.push(t);
  });
  document.getElementById("agenda").innerHTML = meses.map(function (m) {
    return '<section class="agenda__mes" aria-label="' + e(m.nombre) + '"><h3>' + e(m.nombre) + '</h3>' +
      '<ul class="lista-talleres">' + m.lista.map(function (t) { return '<li>' + C.tallerHTML(t) + '</li>'; }).join("") + '</ul></section>';
  }).join("");

  /* Las tarjetas usan h3 para el nombre del taller; dentro de un mes (h3) bajan a h4 */
  document.querySelectorAll(".agenda .taller h3").forEach(function (h) {
    var h4 = document.createElement("h4");
    h4.innerHTML = h.innerHTML;
    h.replaceWith(h4);
  });

  /* ---- Abrir inscripción / lista de espera ---- */
  document.addEventListener("click", function (ev) {
    var ins = ev.target.closest("[data-inscribir]");
    if (ins) {
      var t = C.tallerPorId(ins.getAttribute("data-inscribir"));
      var f = C.fechaTaller(t.fecha);
      document.getElementById("inscripcion-taller").textContent = t.nombre + " · " + f.completa + ", " + t.hora;
      C.abrirDialogo("dialogo-inscripcion");
      return;
    }
    var av = ev.target.closest("[data-avisadme]");
    if (av) {
      document.getElementById("avisadme-taller").textContent = C.tallerPorId(av.getAttribute("data-avisadme")).nombre;
      C.abrirDialogo("dialogo-avisadme");
    }
  });

  /* Si se llega con #taller-…, enfocar esa tarjeta tras pintarla */
  if (location.hash) {
    var destino = document.getElementById(location.hash.slice(1));
    if (destino) { destino.setAttribute("tabindex", "-1"); destino.scrollIntoView(); destino.focus({ preventScroll: true }); }
  }
})();
