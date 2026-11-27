/* ==========================================================================
   El Cajón de Sueños · CATÁLOGO
   Filtros con casillas reales (teclado + lector de pantalla), estado en la URL
   (Atrás funciona y se puede compartir) y MOMENTO DE JUEGO 4: el Cajón comenta.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;
  var libros = window.CAJON_LIBROS;
  var form = document.getElementById("filtros");
  var panel = document.getElementById("filtros-panel");

  var EDADES = {
    "8-9":   { nombre: "8-9 años",   min: 8,  max: 9 },
    "10-12": { nombre: "10-12 años", min: 10, max: 12 }
  };

  /* Comentarios del Cajón según lo que filtras (solo texto: 0 ms de espera) */
  var FRASES_TEMA = {
    "aventura":         "Prepara la mochila.",
    "misterio":         "Aquí hay pistas de las buenas.",
    "fantasia":         "Cuidado: aquí hay magia.",
    "comic":            "¡Viñetas a la vista!",
    "primeras-novelas": "Capítulos cortos, historias grandes.",
    "curiosidades":     "Datos raros para contar en el recreo."
  };

  /* ---- Pintar las casillas ---- */
  function casilla(nombre, valor, texto, icono, color) {
    return '<label class="pildora-check"><input type="checkbox" name="' + nombre + '" value="' + valor + '">' +
      '<span class="pildora ' + (color || "") + '">' + (icono ? C.icono(icono) : "") + C.icono("check", "marca") + e(texto) + '</span></label>';
  }
  var colores = { "aventura": "pildora--menta", "misterio": "pildora--lila", "fantasia": "pildora--lila", "comic": "pildora--rosa", "primeras-novelas": "pildora--rosa", "curiosidades": "pildora--menta" };
  document.getElementById("f-tema").innerHTML = Object.keys(window.CAJON_TEMAS).map(function (t) {
    return casilla("tema", t, window.CAJON_TEMAS[t].nombre, window.CAJON_TEMAS[t].icono, colores[t]);
  }).join("");
  document.getElementById("f-nivel").innerHTML = Object.keys(window.CAJON_NIVELES).map(function (n) {
    return casilla("nivel", n, window.CAJON_NIVELES[n].nombre, window.CAJON_NIVELES[n].icono, "pildora--sol");
  }).join("");
  document.getElementById("f-edad").innerHTML = Object.keys(EDADES).map(function (k) {
    return casilla("edad", k, EDADES[k].nombre, "personas", "pildora--verde");
  }).join("");
  document.getElementById("f-seleccion").innerHTML = casilla("seleccion", "1", "Solo la Selección del Cajón", "sello", "pildora--lila");

  /* ---- Panel abierto en escritorio, plegado en móvil ---- */
  var ancho = window.matchMedia("(min-width: 64rem)");
  function ajustarPanel() { if (ancho.matches) panel.open = true; }
  ajustarPanel();
  ancho.addEventListener("change", ajustarPanel);

  /* ---- Estado ⇄ URL ---- */
  function leerEstado() {
    var fd = new FormData(form);
    return {
      tema: fd.getAll("tema"),
      nivel: fd.getAll("nivel"),
      edad: fd.getAll("edad"),
      seleccion: fd.get("seleccion") === "1"
    };
  }
  function aplicarURL() {
    var p = new URLSearchParams(location.search);
    form.querySelectorAll("input").forEach(function (i) {
      i.checked = p.getAll(i.name).indexOf(i.value) !== -1;
    });
  }
  function escribirURL(est) {
    var p = new URLSearchParams();
    est.tema.forEach(function (v) { p.append("tema", v); });
    est.nivel.forEach(function (v) { p.append("nivel", v); });
    est.edad.forEach(function (v) { p.append("edad", v); });
    if (est.seleccion) p.set("seleccion", "1");
    var q = p.toString();
    history.replaceState(null, "", location.pathname + (q ? "?" + q : ""));
  }

  /* ---- Filtrar ---- */
  function cumple(l, est) {
    if (est.tema.length && est.tema.indexOf(l.tema) === -1) return false;
    if (est.nivel.length && est.nivel.indexOf(l.nivel) === -1) return false;
    if (est.edad.length && !est.edad.some(function (k) { return l.edadMin <= EDADES[k].max && l.edadMax >= EDADES[k].min; })) return false;
    if (est.seleccion && !l.seleccion) return false;
    return true;
  }

  function comentario(est, n) {
    if (n === 0) return "";
    var activos = est.tema.length + est.nivel.length + est.edad.length + (est.seleccion ? 1 : 0);
    if (!activos) return "Todo el Cajón. ¿Por dónde empiezas?";
    if (est.seleccion && activos === 1) return "Lo mejor de lo mejor, elegido uno a uno.";
    if (est.tema.length === 1) {
      var f = FRASES_TEMA[est.tema[0]];
      if (est.nivel.length === 1) f += est.nivel[0] === "empieza" ? " Y fácil de leer solo." : " Para lectores con kilómetros.";
      return f;
    }
    if (est.tema.length > 1) return "Mezcla interesante…";
    if (est.nivel.length === 1) return est.nivel[0] === "empieza" ? "Perfectos para leer solo desde la primera página." : "Para lectores con kilómetros.";
    return n <= 3 ? "Pocos, pero muy elegidos." : "Buena pila para elegir.";
  }

  function pintar() {
    var est = leerEstado();
    var res = libros.filter(function (l) { return cumple(l, est); });
    var n = res.length;

    document.getElementById("rejilla").innerHTML = C.rejillaHTML(res);
    document.getElementById("vacio").hidden = n !== 0;

    var frase = comentario(est, n);
    document.getElementById("contador").innerHTML =
      '<strong>' + (n === 0 ? "Ningún libro" : n + (n === 1 ? " libro para ti" : " libros para ti")) + '</strong>' +
      (frase ? ' <span class="catalogo__comentario">' + C.icono("cajon") + e(frase) + '</span>' : "");

    /* Filtros activos como píldoras con × */
    var chips = [];
    est.tema.forEach(function (v) { chips.push(["tema", v, window.CAJON_TEMAS[v].nombre]); });
    est.nivel.forEach(function (v) { chips.push(["nivel", v, window.CAJON_NIVELES[v].nombre]); });
    est.edad.forEach(function (v) { chips.push(["edad", v, EDADES[v].nombre]); });
    if (est.seleccion) chips.push(["seleccion", "1", "Selección del Cajón"]);
    document.getElementById("filtros-activos").innerHTML = chips.map(function (c) {
      return '<button type="button" class="pildora pildora--sol" data-quitar="' + c[0] + '|' + c[1] + '" aria-label="Quitar filtro: ' + e(c[2]) + '">' + e(c[2]) + C.icono("cerrar") + '</button>';
    }).join("") + (chips.length > 1 ? '<button type="button" class="boton-texto" data-quitar-todo>Quitar todo</button>' : "");

    var marcador = document.getElementById("filtros-n");
    marcador.hidden = !chips.length;
    marcador.textContent = chips.length;

    escribirURL(est);
  }

  form.addEventListener("change", pintar);
  form.addEventListener("submit", function (ev) { ev.preventDefault(); });

  document.addEventListener("click", function (ev) {
    var q = ev.target.closest("[data-quitar]");
    if (q) {
      var partes = q.getAttribute("data-quitar").split("|");
      var input = form.querySelector('input[name="' + partes[0] + '"][value="' + partes[1] + '"]');
      if (input) input.checked = false;
      pintar();
      /* el foco no se pierde: va al contador de resultados */
      var sig = document.querySelector("[data-quitar]") || document.getElementById("rejilla").querySelector("a") || panel.querySelector("summary");
      if (sig) sig.focus();
      return;
    }
    if (ev.target.closest("[data-quitar-todo]")) {
      form.reset();
      pintar();
      var primero = document.getElementById("rejilla").querySelector("a");
      if (primero) primero.focus();
    }
  });

  aplicarURL();
  pintar();
})();
