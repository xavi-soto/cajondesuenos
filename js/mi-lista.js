/* ==========================================================================
   El Cajón de Sueños · MI LISTA
   Los libros guardados viven solo en este navegador (sin datos personales).
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var llena = document.getElementById("lista-llena");
  var vacia = document.getElementById("lista-vacia");
  var vista = document.getElementById("vista-familia");
  var botonVista = document.getElementById("ver-familia");

  function libros() { return C.lista.ids().map(C.libroPorId).filter(Boolean); }

  function pintar() {
    var l = libros(), n = l.length;
    llena.hidden = n === 0;
    vacia.hidden = n !== 0;
    if (!n) return;

    document.getElementById("lista-cuenta").textContent = n === 1 ? "1 libro en tu pila" : n + " libros en tu pila";
    document.getElementById("rejilla-lista").innerHTML = C.rejillaHTML(l, "h2");

    document.getElementById("tabla-lista").innerHTML = l.map(function (b) {
      return '<tr><td><a href="' + C.enlaceLibro(b) + '">' + e(b.titulo) + '</a></td><td>' + e(b.autor) + '</td><td>' + C.edad(b.edadMin, b.edadMax) + '</td><td>' + C.precio(b.precio) + '</td></tr>';
    }).join("");
    var total = l.reduce(function (s, b) { return s + b.precio; }, 0);
    document.getElementById("tabla-total").textContent = C.precio(total);
  }

  /* Si se quita un libro desde su estrella, la pila se actualiza
     (se espera un instante para que se vea la estrella apagarse) */
  document.addEventListener("cajon:lista", function (ev) {
    if (ev.detail.guardado) return;
    setTimeout(function () {
      pintar();
      if (llena.hidden) vacia.querySelector("a").focus();
      else botonVista.focus();   /* la tarjeta ya no existe: el foco va a un sitio estable */
    }, 250);
  });

  botonVista.addEventListener("click", function () {
    var abrir = vista.hidden;
    vista.hidden = !abrir;
    botonVista.setAttribute("aria-expanded", abrir);
    if (abrir) vista.focus();
  });

  document.getElementById("imprimir").addEventListener("click", function () { window.print(); });

  /* Añadir toda la pila al carrito (demostración) */
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest("[data-anadir-todos]")) return;
    var l = libros();
    l.forEach(function (b) { C.carrito.anadir(b.id); });
    C.avisar(l.length === 1 ? "Tu libro está en el carrito." : "¡Los " + l.length + " libros están en el carrito!");
  });

  document.getElementById("copiar").addEventListener("click", function () {
    var texto = "Mi lista de El Cajón de Sueños:\n" + libros().map(function (b) {
      return "- " + b.titulo + " (" + b.autor + ") · " + C.precio(b.precio);
    }).join("\n");
    function hecho() { C.avisar("Lista copiada. ¡Pégala donde quieras!"); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(hecho, copiarViejo);
    } else copiarViejo();
    function copiarViejo() {
      var t = document.createElement("textarea");
      t.value = texto;
      t.setAttribute("readonly", "");
      t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { document.execCommand("copy"); hecho(); } catch (err) { C.avisar("No se ha podido copiar. Prueba a imprimirla."); }
      t.remove();
    }
  });

  pintar();
})();
