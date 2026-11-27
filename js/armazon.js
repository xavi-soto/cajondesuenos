/* ==========================================================================
   El Cajón de Sueños · ARMAZÓN (todas las páginas)
   - Cabecera: barra lateral (escritorio) / barra superior + menú (móvil)
   - Pie
   - Mi lista (lista de deseos en el navegador, sin datos personales)
   - Aviso flotante (microrrecompensas)
   - El Cajón (descubrir un libro por estado de ánimo)
   - Diálogos y formularios de demostración
   Requiere: iconos.js, data/libros.js, comun.js
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon, e = C.escapar;

  var SECCIONES = [
    { id: "libros",    num: "01", nombre: "Libros",              href: "libros.html",    icono: "libro",      estilo: "grito" },
    { id: "seleccion", num: "02", nombre: "Selección del Cajón", href: "seleccion.html", icono: "sello",      estilo: "susurro" },
    { id: "talleres",  num: "03", nombre: "Talleres",            href: "talleres.html",  icono: "lapiz",      estilo: "grito" },
    { id: "familias",  num: "04", nombre: "Familias",            href: "familias.html",  icono: "bocadillos", estilo: "susurro" },
    { id: "visitanos", num: "05", nombre: "Visítanos",           href: "visitanos.html", icono: "ubicacion",  estilo: "grito" }
  ];
  C.secciones = SECCIONES;

  var cuerpo = document.body;
  var seccionActual = cuerpo.getAttribute("data-seccion") || "inicio";
  /* data-subpagina: la ficha de libro pertenece a 01 Libros pero no es su portada */
  var esSubpagina = cuerpo.hasAttribute("data-subpagina");

  function marcaActual(s) {
    if (s.id !== seccionActual) return "";
    return esSubpagina ? ' aria-current="true"' : ' aria-current="page"';
  }

  /* ------------------------------------------------------------------------
     MI LISTA (localStorage envuelto en try/catch; si falla, vive en memoria)
     ------------------------------------------------------------------------ */
  var CLAVE = "cajon-mi-lista";
  var memoria = [];
  function leer() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE) || "[]");
      return Array.isArray(v) ? v.filter(function (id) { return C.libroPorId(id); }) : [];
    } catch (err) { return memoria.slice(); }
  }
  function escribir(lista) {
    memoria = lista.slice();
    try { localStorage.setItem(CLAVE, JSON.stringify(lista)); } catch (err) { /* sin almacenamiento: seguimos en memoria */ }
  }
  memoria = leer();

  C.lista = {
    ids: function () { return leer(); },
    tiene: function (id) { return leer().indexOf(id) !== -1; },
    contar: function () { return leer().length; },
    quitar: function (id) {
      escribir(leer().filter(function (x) { return x !== id; }));
      avisarCambio(id, false);
    },
    alternar: function (id) {
      var l = leer(), i = l.indexOf(id), ahora;
      if (i === -1) { l.push(id); ahora = true; } else { l.splice(i, 1); ahora = false; }
      escribir(l);
      avisarCambio(id, ahora);
      return ahora;
    }
  };

  function avisarCambio(id, guardado) {
    document.dispatchEvent(new CustomEvent("cajon:lista", { detail: { id: id, guardado: guardado } }));
  }

  /* ------------------------------------------------------------------------
     CARRITO (DEMOSTRACIÓN: muestra cómo funcionará la compra; no se cobra nada)
     Se guarda solo en este navegador: { idLibro: cantidad }
     ------------------------------------------------------------------------ */
  var CLAVE_CARRITO = "cajon-carrito";
  var memoriaCarrito = {};
  function leerCarrito() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE_CARRITO) || "{}");
      var limpio = {};
      Object.keys(v || {}).forEach(function (id) {
        var n = parseInt(v[id], 10);
        if (C.libroPorId(id) && n > 0) limpio[id] = Math.min(n, 9);
      });
      return limpio;
    } catch (err) { return JSON.parse(JSON.stringify(memoriaCarrito)); }
  }
  function escribirCarrito(c) {
    memoriaCarrito = c;
    try { localStorage.setItem(CLAVE_CARRITO, JSON.stringify(c)); } catch (err) { /* seguimos en memoria */ }
    document.dispatchEvent(new CustomEvent("cajon:carrito"));
  }
  memoriaCarrito = leerCarrito();

  C.carrito = {
    /* [{ libro, cantidad, importe }] */
    lineas: function () {
      var c = leerCarrito();
      return Object.keys(c).map(function (id) {
        var l = C.libroPorId(id);
        return { libro: l, cantidad: c[id], importe: l.precio * c[id] };
      });
    },
    contar: function () {
      var c = leerCarrito();
      return Object.keys(c).reduce(function (s, id) { return s + c[id]; }, 0);
    },
    subtotal: function () { return this.lineas().reduce(function (s, x) { return s + x.importe; }, 0); },
    anadir: function (id) {
      var c = leerCarrito();
      c[id] = Math.min((c[id] || 0) + 1, 9);
      escribirCarrito(c);
      return c[id];
    },
    cambiar: function (id, n) {
      var c = leerCarrito();
      if (n <= 0) delete c[id]; else c[id] = Math.min(n, 9);
      escribirCarrito(c);
    },
    quitar: function (id) { this.cambiar(id, 0); },
    vaciar: function () { escribirCarrito({}); },
    /* envío: "tienda" (gratis) o "casa" (gratis desde C.ENVIO_GRATIS) */
    envio: function (modo) {
      if (modo !== "casa") return 0;
      return this.subtotal() >= C.ENVIO_GRATIS ? 0 : C.ENVIO;
    }
  };

  /* ------------------------------------------------------------------------
     CABECERA
     ------------------------------------------------------------------------ */


  function contadorHTML() {
    var n = C.lista.contar();
    return '<span class="contador" data-contador-lista>' + n + '</span><span class="visualmente-oculto" data-contador-texto> ' + (n === 1 ? "libro" : "libros") + '</span>';
  }

  function contadorCarritoHTML() {
    var n = C.carrito.contar();
    return '<span class="contador" data-contador-carrito>' + n + '</span><span class="visualmente-oculto" data-contador-carrito-texto> ' + (n === 1 ? "libro" : "libros") + '</span>';
  }

  function construirCabecera() {
    var cab = document.getElementById("lateral");
    if (!cab) return;
    var nav = SECCIONES.map(function (s) {
      return '<li><a class="cajon-nav c-' + s.id + '" href="' + s.href + '"' + marcaActual(s) + '>' +
        '<span class="cajon-nav__fila"><span>' + s.num + '</span>' +
          '<span class="cajon-nav__flecha">' + C.icono("flecha") + '</span>' +
          '<span class="cajon-nav__aqui">Estás aquí</span></span>' +
        '<span class="cajon-nav__nombre">' + C.icono(s.icono) + e(s.nombre) + '</span>' +
      '</a></li>';
    }).join("");

    cab.innerHTML =
      '<a class="lateral__logo" href="index.html"' + (seccionActual === "inicio" ? ' aria-current="page"' : '') + '>' +
        /* LOGO: img/cajonsuenoslogo.png */
        '<img src="img/cajonsuenoslogo.png" alt="El Cajón de Sueños, ir al inicio" width="321" height="321"></a>' +
      '<div class="lateral__acciones">' +
        '<a class="pildora pildora--sol" href="mi-lista.html"' + (seccionActual === "lista" ? ' aria-current="page"' : '') + '>' +
          C.icono("estrella") + '<span class="solo-amplio">Mi lista</span>' + contadorHTML() + '</a>' +
        /* Carrito: sin JS lleva a carrito.html; con JS abre el panel lateral */
        '<a class="pildora pildora--coral lateral__carrito" href="carrito.html" data-abrir-carrito' + (seccionActual === "carrito" ? ' aria-current="page"' : '') + '>' +
          C.icono("bolsa") + '<span class="solo-amplio">Carrito</span>' + contadorCarritoHTML() + '</a>' +
        '<button type="button" class="pildora pildora--morado lateral__cajon" data-abrir-cajon>' + C.icono("cajon") + 'Abrir el Cajón</button>' +
        '<button type="button" class="pildora pildora--morado lateral__menu" aria-haspopup="dialog" aria-controls="menu-movil" data-abrir-dialogo="menu-movil">' +
          C.icono("menu") + '<span class="lateral__menu-texto">Menú</span></button>' +
      '</div>' +
      '<nav class="lateral__nav" aria-label="Secciones"><ul class="mueble">' + nav + '</ul></nav>';

    /* En escritorio las acciones van al final de la barra */
    if (window.matchMedia("(min-width: 64rem)").matches) cab.appendChild(cab.querySelector(".lateral__acciones"));
    window.matchMedia("(min-width: 64rem)").addEventListener("change", function (m) {
      var acc = cab.querySelector(".lateral__acciones");
      if (m.matches) cab.appendChild(acc);
      else cab.insertBefore(acc, cab.querySelector(".lateral__nav"));
    });
  }

  function construirMenu() {
    var items = '<li><a class="pildora c-inicio pildora--susurro" href="index.html"' + (seccionActual === "inicio" ? ' aria-current="page"' : '') + '>' +
      C.icono("cajon") + 'Inicio' + (seccionActual === "inicio" ? '<span class="aqui">Estás aquí</span>' : '') + '</a></li>' +
      SECCIONES.map(function (s) {
        return '<li><a class="pildora c-' + s.id + ' pildora--' + s.estilo + '" href="' + s.href + '"' + marcaActual(s) + '>' +
          '<span class="num">' + s.num + '</span>' + C.icono(s.icono) + e(s.nombre) +
          (s.id === seccionActual ? '<span class="aqui">Estás aquí</span>' : '') + '</a></li>';
      }).join("");

    var d = document.createElement("dialog");
    d.className = "menu-movil";
    d.id = "menu-movil";
    d.setAttribute("aria-label", "Menú");
    d.innerHTML =
      '<div class="menu-movil__cabecera">' +
        '<img src="img/cajonsuenoslogo.png" alt="" width="321" height="321">' +
        '<button type="button" class="boton-cerrar" data-cerrar>Cerrar ' + C.icono("cerrar") + '</button>' +
      '</div>' +
      '<nav aria-label="Secciones"><ul class="menu-movil__lista">' + items + '</ul></nav>' +
      '<div class="menu-movil__extra">' +
        '<a class="pildora pildora--sol" href="mi-lista.html">' + C.icono("estrella") + 'Mi lista</a>' +
        '<a class="pildora pildora--verde" href="carrito.html">' + C.icono("bolsa") + 'Carrito</a>' +
        '<button type="button" class="pildora pildora--lila" data-abrir-cajon>' + C.icono("cajon") + 'Abrir el Cajón</button>' +
      '</div>' +
      '<p class="menu-movil__lema" aria-hidden="true">Leer · Jugar · Elegir · Compartir</p>';
    cuerpo.appendChild(d);
  }

  function construirPie() {
    var pie = document.getElementById("pie");
    if (!pie) return;
    pie.innerHTML =
      '<div class="envoltura">' +
        '<div class="pie__marca"><img src="img/cajonsuenoslogo.png" alt="" width="321" height="321">' +
          '<p>Experiencias literarias que despiertan la curiosidad.</p></div>' +
        '<div><h2>La librería</h2>' +
          '<address>Calle de las Estanterías, 7<br>00000 Ciudad Ejemplo</address>' +
          '<p>Martes a sábado, de 10:00 a 14:00 y de 17:00 a 20:30.</p></div>' +
        '<p class="pie__aviso">Maqueta de diseño. Libros, autores, talleres y dirección son ficticios. El carrito y la compra son una demostración: aquí no se paga nada ni se envía ningún dato.</p>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     AVISO FLOTANTE
     ------------------------------------------------------------------------ */
  var aviso, temporizador;
  function construirAviso() {
    aviso = document.createElement("div");
    aviso.className = "aviso-flotante";
    aviso.setAttribute("role", "status");
    aviso.setAttribute("aria-live", "polite");
    cuerpo.appendChild(aviso);
  }
  C.avisar = function (texto) {
    clearTimeout(temporizador);
    aviso.classList.remove("visible");
    aviso.textContent = "";
    /* pequeño respiro para que el lector de pantalla note el cambio */
    setTimeout(function () {
      aviso.textContent = texto;
      void aviso.offsetWidth;
      aviso.classList.add("visible");
    }, 30);
    temporizador = setTimeout(function () { aviso.textContent = ""; aviso.classList.remove("visible"); }, 3200);
  };

  /* ------------------------------------------------------------------------
     GUARDAR EN MI LISTA (delegado: sirve para cualquier botón data-guardar)
     ------------------------------------------------------------------------ */
  function reanimar(el, clase) {
    el.classList.remove(clase);
    void el.offsetWidth;
    el.classList.add(clase);
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-guardar]");
    if (!b) return;
    var id = b.getAttribute("data-guardar");
    var libro = C.libroPorId(id);
    var guardado = C.lista.alternar(id);
    if (guardado) {
      reanimar(b, "brilla");
      var n = C.lista.contar();
      C.avisar(n === 3 ? "¡Ya tienes una pila de 3! Mírala en Mi lista y enséñasela a tu familia."
        : "¡Guardado! «" + libro.titulo + "» está en tu lista.");
    } else {
      C.avisar("Quitado de tu lista.");
    }
  });

  /* Mantiene sincronizados todos los botones y contadores de la página */
  document.addEventListener("cajon:lista", function (ev) {
    var id = ev.detail.id, g = ev.detail.guardado;
    document.querySelectorAll('[data-guardar="' + id + '"]').forEach(function (b) {
      b.setAttribute("aria-pressed", g);
      var t = b.querySelector("[data-guardar-texto]");
      if (t) t.textContent = g ? "En mi lista" : "Guardar en mi lista";
    });
    var n = C.lista.contar();
    document.querySelectorAll("[data-contador-lista]").forEach(function (c) {
      c.textContent = n;
      if (g) reanimar(c, "salta");
    });
    document.querySelectorAll("[data-contador-texto]").forEach(function (c) { c.textContent = " " + (n === 1 ? "libro" : "libros"); });
  });

  /* ------------------------------------------------------------------------
     CARRITO: líneas, panel lateral y acciones (añadir, +, −, quitar)
     ------------------------------------------------------------------------ */
  /* Líneas del carrito; se usan en el panel y en carrito.html */
  C.carritoLineasHTML = function () {
    return '<ul class="carrito-lineas">' + C.carrito.lineas().map(function (x) {
      var l = x.libro, id = e(l.id);
      return '<li class="carrito-linea">' +
        '<a class="carrito-linea__portada" href="' + C.enlaceLibro(l) + '" tabindex="-1" aria-hidden="true">' + C.portadaHTML(l) + '</a>' +
        '<div class="carrito-linea__info">' +
          '<a class="carrito-linea__titulo" href="' + C.enlaceLibro(l) + '">' + e(l.titulo) + '</a>' +
          '<span class="carrito-linea__autor">' + e(l.autor) + ' · ' + C.precio(l.precio) + '</span>' +
          '<div class="cantidad" role="group" aria-label="Cantidad de «' + e(l.titulo) + '»">' +
            '<button type="button" class="cantidad__boton" data-carrito-menos="' + id + '" aria-label="Quitar uno">' + C.icono("menos") + '</button>' +
            '<span class="cantidad__numero" aria-live="polite">' + x.cantidad + '</span>' +
            '<button type="button" class="cantidad__boton" data-carrito-mas="' + id + '" aria-label="Añadir uno"' + (x.cantidad >= 9 ? " disabled" : "") + '>' + C.icono("mas") + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="carrito-linea__fin">' +
          '<span class="carrito-linea__importe">' + C.precio(x.importe) + '</span>' +
          '<button type="button" class="carrito-linea__quitar" data-carrito-quitar="' + id + '" aria-label="Quitar «' + e(l.titulo) + '» del carrito">' + C.icono("papelera") + '</button>' +
        '</div>' +
      '</li>';
    }).join("") + '</ul>';
  };

  /* Texto de envío gratis: cuánto falta */
  C.carritoEnvioTexto = function () {
    var falta = C.ENVIO_GRATIS - C.carrito.subtotal();
    return falta > 0
      ? "Te faltan " + C.precio(falta) + " para el envío a casa gratis. Recoger en la librería siempre es gratis."
      : "¡Envío a casa gratis! También puedes recogerlo en la librería.";
  };

  function construirPanelCarrito() {
    var d = document.createElement("dialog");
    d.className = "dialogo dialogo--carrito";
    d.id = "panel-carrito";
    d.setAttribute("aria-labelledby", "panel-carrito-titulo");
    d.innerHTML =
      '<div class="dialogo__cabecera"><h2 id="panel-carrito-titulo">Tu carrito</h2>' +
        '<button type="button" class="boton-cerrar" data-cerrar>Cerrar ' + C.icono("cerrar") + '</button></div>' +
      '<div class="dialogo__cuerpo" id="panel-carrito-contenido"></div>';
    cuerpo.appendChild(d);
  }

  function pintarPanelCarrito() {
    var cont = document.getElementById("panel-carrito-contenido");
    if (!cont) return;
    var n = C.carrito.contar();
    if (!n) {
      cont.innerHTML =
        '<div class="carrito-vacio">' + C.icono("bolsa", "carrito-vacio__icono") +
          '<p><b>Tu carrito está vacío.</b> Toca la bolsa de cualquier libro para añadirlo.</p>' +
          '<a class="boton boton--verde" href="libros.html">' + C.icono("libro") + 'Explorar libros</a></div>';
      return;
    }
    cont.innerHTML =
      C.carritoLineasHTML() +
      '<div class="carrito-resumen">' +
        '<p class="carrito-resumen__fila"><span>Subtotal (' + n + (n === 1 ? " libro" : " libros") + ')</span><b>' + C.precio(C.carrito.subtotal()) + '</b></p>' +
        '<p class="carrito-resumen__envio">' + C.icono("camion") + C.carritoEnvioTexto() + '</p>' +
      '</div>' +
      '<div class="carrito-acciones">' +
        '<a class="boton" href="carrito.html">' + C.icono("bolsa") + 'Tramitar pedido</a>' +
        '<button type="button" class="boton boton--secundario" data-cerrar>Seguir explorando</button>' +
      '</div>' +
      '<p class="aviso-maqueta">' + C.icono("bombilla") + 'Carrito de demostración: así funcionará la compra, pero aquí no se cobra nada.</p>';
  }

  /* Al re-pintar, el foco vuelve al mismo botón (no se pierde al pulsar + / −) */
  function firmaFoco() {
    var a = document.activeElement;
    if (!a) return null;
    var attrs = ["data-carrito-mas", "data-carrito-menos", "data-carrito-quitar"];
    for (var i = 0; i < attrs.length; i++) if (a.hasAttribute && a.hasAttribute(attrs[i])) return [attrs[i], a.getAttribute(attrs[i])];
    return null;
  }

  document.addEventListener("click", function (ev) {
    var anadir = ev.target.closest("[data-carrito-anadir]");
    if (anadir) {
      var libro = C.libroPorId(anadir.getAttribute("data-carrito-anadir"));
      var cant = C.carrito.anadir(libro.id);
      reanimar(anadir, "brilla");
      C.avisar(cant > 1 ? "Añadido otra vez: llevas " + cant + " de «" + libro.titulo + "»."
                        : "¡Al carrito! «" + libro.titulo + "» ya está dentro.");
      return;
    }
    var abrir = ev.target.closest("[data-abrir-carrito]");
    if (abrir) {
      if (seccionActual === "carrito") return;   /* ya estamos en la página del carrito */
      ev.preventDefault();
      var menu = document.getElementById("menu-movil");
      if (menu && menu.open) menu.close();
      pintarPanelCarrito();
      C.abrirDialogo("panel-carrito");
      return;
    }
    var mas = ev.target.closest("[data-carrito-mas]"), menos = ev.target.closest("[data-carrito-menos]"), quitar = ev.target.closest("[data-carrito-quitar]");
    var id, foco = firmaFoco();
    if (mas)   { id = mas.getAttribute("data-carrito-mas");     C.carrito.cambiar(id, (leerCarrito()[id] || 0) + 1); }
    if (menos) { id = menos.getAttribute("data-carrito-menos"); C.carrito.cambiar(id, (leerCarrito()[id] || 0) - 1); }
    if (quitar){ id = quitar.getAttribute("data-carrito-quitar"); C.carrito.quitar(id); C.avisar("Quitado del carrito."); }
    if (id) {
      var el = foco && document.querySelector("[" + foco[0] + '="' + foco[1] + '"]');
      if (el && !el.disabled) el.focus();
      else {
        var panel = document.getElementById("panel-carrito");
        var destino = (panel && panel.open ? panel : document).querySelector("[data-carrito-quitar], .carrito-vacio a, [data-carrito-paso]");
        if (destino) destino.focus();
      }
    }
  });

  /* Contadores y panel siempre al día */
  document.addEventListener("cajon:carrito", function () {
    var n = C.carrito.contar();
    document.querySelectorAll("[data-contador-carrito]").forEach(function (c) { c.textContent = n; reanimar(c, "salta"); });
    document.querySelectorAll("[data-contador-carrito-texto]").forEach(function (c) { c.textContent = " " + (n === 1 ? "libro" : "libros"); });
    var panel = document.getElementById("panel-carrito");
    if (panel && panel.open) pintarPanelCarrito();
  });

  /* ------------------------------------------------------------------------
     WHATSAPP: «¡Pregunta por él en tiempo real!»
     Con C.WHATSAPP vacío (maqueta) solo enseña cómo funcionará.
     ------------------------------------------------------------------------ */
  function construirWhatsapp() {
    var d = document.createElement("dialog");
    d.className = "dialogo dialogo--whatsapp";
    d.id = "dialogo-whatsapp";
    d.setAttribute("aria-labelledby", "whatsapp-titulo");
    d.innerHTML =
      '<div class="dialogo__cabecera"><h2 id="whatsapp-titulo">¡Pregunta por él en tiempo real!</h2>' +
        '<button type="button" class="boton-cerrar" data-cerrar>Cerrar ' + C.icono("cerrar") + '</button></div>' +
      '<div class="dialogo__cuerpo" id="whatsapp-contenido"></div>';
    cuerpo.appendChild(d);
  }

  function abrirWhatsapp(libro) {
    var mensaje = "Hola, me interesa «" + libro.titulo + "» de " + libro.autor + ". ¿Lo tenéis disponible?";
    var cont = document.getElementById("whatsapp-contenido");
    var accion = C.WHATSAPP
      ? '<a class="boton boton--whatsapp" href="https://wa.me/' + encodeURIComponent(C.WHATSAPP) + '?text=' + encodeURIComponent(mensaje) + '" target="_blank" rel="noopener">' +
          C.icono("chat") + 'Abrir WhatsApp<span class="visualmente-oculto"> (se abre en otra pestaña)</span></a>'
      : '<button type="button" class="boton boton--whatsapp" data-whatsapp-demo>' + C.icono("chat") + 'Abrir WhatsApp</button>';
    cont.innerHTML =
      '<div class="whatsapp-libro">' +
        '<div class="whatsapp-libro__portada">' + C.portadaHTML(libro) + '</div>' +
        '<p>Escríbenos y una librera te contesta al momento: si está en la tienda, para qué edad es, si hay más de la serie… ' +
        'Pregunta por <b>«' + e(libro.titulo) + '»</b>.</p>' +
      '</div>' +
      '<div class="whatsapp-burbuja"><span class="visualmente-oculto">Mensaje preparado: </span>' + e(mensaje) + '</div>' +
      '<p class="whatsapp-horario">' + C.icono("reloj") + 'Respondemos de martes a sábado, de 10:00 a 14:00 y de 17:00 a 20:30.</p>' +
      '<div class="carrito-acciones">' + accion + '</div>' +
      '<p class="aviso-maqueta" id="whatsapp-aviso" hidden>' + C.icono("bombilla") +
        'Maqueta: aquí se abriría WhatsApp con este mensaje listo para enviar. Falta poner el número real de la librería.</p>';
    C.abrirDialogo("dialogo-whatsapp");
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-whatsapp]");
    if (b) {
      /* si estamos dentro del Cajón, se cierra para no apilar diálogos */
      var cajon = document.getElementById("dialogo-cajon");
      if (cajon && cajon.open) cajon.close();
      abrirWhatsapp(C.libroPorId(b.getAttribute("data-whatsapp")));
      return;
    }
    if (ev.target.closest("[data-whatsapp-demo]")) {
      var av = document.getElementById("whatsapp-aviso");
      av.hidden = false;
      C.avisar("En la web real se abriría WhatsApp.");
    }
  });

  /* ------------------------------------------------------------------------
     DIÁLOGOS GENÉRICOS
     ------------------------------------------------------------------------ */
  C.abrirDialogo = function (id) {
    var d = document.getElementById(id);
    if (d && !d.open) { d.showModal(); document.documentElement.classList.add("sin-scroll"); }
    return d;
  };

  document.addEventListener("click", function (ev) {
    var abrir = ev.target.closest("[data-abrir-dialogo]");
    if (abrir) { C.abrirDialogo(abrir.getAttribute("data-abrir-dialogo")); return; }

    var cerrar = ev.target.closest("[data-cerrar]");
    if (cerrar) { cerrar.closest("dialog").close(); return; }

    /* Clic en el fondo oscuro de un diálogo (no en el menú, que ocupa toda la pantalla) */
    if (ev.target.tagName === "DIALOG" && ev.target.classList.contains("dialogo")) {
      var r = ev.target.getBoundingClientRect();
      var fuera = ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      if (fuera) ev.target.close();
    }
  });

  /* Al cerrar un diálogo, sus formularios vuelven a su estado inicial */
  document.addEventListener("close", function (ev) {
    if (ev.target.tagName !== "DIALOG") return;
    /* respaldo del bloqueo de scroll: se libera cuando no queda ningún diálogo abierto */
    if (!document.querySelector("dialog[open]")) document.documentElement.classList.remove("sin-scroll");
    ev.target.querySelectorAll("form[data-demo]").forEach(reiniciarDemo);
  }, true);

  /* ------------------------------------------------------------------------
     FORMULARIOS DE DEMOSTRACIÓN: no envían nada, solo muestran la confirmación
     ------------------------------------------------------------------------ */
  function reiniciarDemo(form) {
    form.reset();
    form.hidden = false;
    var conf = document.getElementById(form.getAttribute("data-demo"));
    if (conf) conf.hidden = true;
  }

  document.addEventListener("submit", function (ev) {
    var form = ev.target.closest("form[data-demo]");
    if (!form) return;
    ev.preventDefault();          /* la validación nativa ya ha comprobado los campos */
    var conf = document.getElementById(form.getAttribute("data-demo"));
    form.reset();                 /* no guardamos ni un dato */
    form.hidden = true;
    if (conf) { conf.hidden = false; conf.focus(); }
  });

  document.addEventListener("click", function (ev) {
    var otra = ev.target.closest("[data-demo-otra]");
    if (!otra) return;
    var form = document.querySelector('form[data-demo="' + otra.getAttribute("data-demo-otra") + '"]');
    if (form) { reiniciarDemo(form); var p = form.querySelector("input, select, textarea"); if (p) p.focus(); }
  });

  /* ------------------------------------------------------------------------
     MOMENTO DE JUEGO 2 · EL CAJÓN
     Elige un estado de ánimo y el Cajón saca un libro al azar.
     ------------------------------------------------------------------------ */
  var ultimoId = null;

  function escenaSVG() {
    /* ILUSTRACIÓN: cajon-escena (puede sustituirse por una ilustración real animada) */
    return '<svg class="cajon-escena__svg" viewBox="0 0 240 150" aria-hidden="true" focusable="false">' +
      '<g class="cajon-escena__estrellas">' +
        '<path d="M60 40c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11z" fill="#F7C548"/>' +
        '<path d="M182 30c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8z" fill="#3DB499"/>' +
        '<path d="M196 78c.6 4 2.4 5.8 6.4 6.4-4 .6-5.8 2.4-6.4 6.4-.6-4-2.4-5.8-6.4-6.4 4-.6 5.8-2.4 6.4-6.4z" fill="#ED6C64"/>' +
      '</g>' +
      '<rect x="62" y="48" width="116" height="96" rx="3" fill="#E6D6BC"/>' +
      '<rect x="74" y="60" width="92" height="30" fill="#3DB499"/>' +
      '<path d="M108 75h24" stroke="#B23A33" stroke-width="4"/>' +
      '<rect x="74" y="100" width="92" height="12" fill="#B23A33"/>' +
      '<g class="cajon-escena__libro"><rect x="104" y="96" width="32" height="44" rx="2" fill="#5F4895"/>' +
        '<path d="M110 96v44" stroke="#B23A33" stroke-width="2"/><path d="M115 106h15M115 112h10" stroke="#FFF7EA" stroke-width="3"/></g>' +
      '<g class="cajon-escena__frente"><rect x="74" y="100" width="92" height="32" fill="#F7C548"/>' +
        '<path d="M108 116h24" stroke="#B23A33" stroke-width="4"/></g>' +
    '</svg>';
  }

  function construirCajon() {
    var animos = window.CAJON_ANIMOS || {};
    var botones = Object.keys(animos).map(function (k) {
      return '<button type="button" class="pildora pildora--menta" data-animo="' + k + '" aria-pressed="false">' + C.icono(animos[k].icono) + e(animos[k].nombre) + '</button>';
    }).join("") + '<button type="button" class="pildora pildora--sol" data-animo="sorpresa" aria-pressed="false">' + C.icono("dado") + 'Sorpréndeme</button>';

    var d = document.createElement("dialog");
    d.className = "dialogo dialogo--morado dialogo--cajon";
    d.id = "dialogo-cajon";
    d.setAttribute("aria-labelledby", "cajon-titulo");
    d.innerHTML =
      '<div class="dialogo__cabecera"><h2 id="cajon-titulo">El Cajón</h2>' +
        '<button type="button" class="boton-cerrar" data-cerrar>Cerrar ' + C.icono("cerrar") + '</button></div>' +
      '<div class="dialogo__cuerpo">' +
        '<p><b>¿Qué te apetece hoy?</b> Elige y el Cajón saca un libro para ti.</p>' +
        '<div class="cajon-animos" role="group" aria-label="Estados de ánimo">' + botones + '</div>' +
        '<div class="cajon-escena" data-ilustracion="cajon-escena">' + escenaSVG() + '</div>' +
        '<div class="cajon-resultado" aria-live="polite"></div>' +
      '</div>';
    cuerpo.appendChild(d);

    d.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-animo]");
      if (b) sacarLibro(b.getAttribute("data-animo"));
      var otro = ev.target.closest("[data-cajon-otro]");
      if (otro) sacarLibro(otro.getAttribute("data-cajon-otro"), true);
    });
    d.addEventListener("close", function () {
      d.querySelector(".cajon-resultado").innerHTML = "";
      d.querySelector(".cajon-escena").classList.remove("abierto");
      d.querySelectorAll("[data-animo]").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
    });
  }

  function sacarLibro(animo, enfocarOtro) {
    var d = document.getElementById("dialogo-cajon");
    var libros = window.CAJON_LIBROS;
    var opciones = animo === "sorpresa" ? libros : libros.filter(function (l) { return l.animo.indexOf(animo) !== -1; });
    if (opciones.length > 1) opciones = opciones.filter(function (l) { return l.id !== ultimoId; });
    var libro = opciones[Math.floor(Math.random() * opciones.length)];
    ultimoId = libro.id;

    d.querySelectorAll("[data-animo]").forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-animo") === animo); });

    var escena = d.querySelector(".cajon-escena");
    escena.classList.remove("abierto");
    void escena.offsetWidth;
    escena.classList.add("abierto");

    var tema = window.CAJON_TEMAS[libro.tema];
    var res = d.querySelector(".cajon-resultado");
    res.innerHTML =
      '<article class="cajon-libro">' +
        '<div class="cajon-libro__portada">' + C.portadaHTML(libro) + '</div>' +
        '<div class="cajon-libro__info">' +
          '<p class="cajon-libro__pre">El Cajón ha sacado…</p>' +
          '<h3>' + e(libro.titulo) + '</h3>' +
          '<p>' + e(libro.autor) + ' · ' + C.icono(tema.icono) + ' ' + e(tema.nombre) + ' · ' + C.edad(libro.edadMin, libro.edadMax) + '</p>' +
          '<p class="cajon-libro__gancho">' + e(libro.gancho) + '</p>' +
        '</div>' +
        '<div class="cajon-libro__acciones">' +
          '<a class="boton boton--verde" href="' + C.enlaceLibro(libro) + '">Ver ficha ' + C.icono("derecha") + '</a>' +
          C.botonCarritoHTML(libro, "texto") +
          C.botonWhatsappHTML(libro) +
          C.botonGuardarHTML(libro) +
          '<button type="button" class="boton boton--secundario" data-cajon-otro="' + e(animo) + '">' + C.icono("dado") + 'Otro</button>' +
        '</div>' +
      '</article>';
    if (enfocarOtro) res.querySelector("[data-cajon-otro]").focus();
  }

  C.abrirCajon = function (animo) {
    var d = C.abrirDialogo("dialogo-cajon");
    if (animo) sacarLibro(animo);
    return d;
  };

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-abrir-cajon]");
    if (!b) return;
    var menu = document.getElementById("menu-movil");
    if (menu && menu.open) menu.close();
    C.abrirCajon(b.getAttribute("data-abrir-cajon") || null);
  });

  /* ------------------------------------------------------------------------
     ARRANQUE
     ------------------------------------------------------------------------ */
  construirCabecera();
  construirMenu();
  construirPie();
  construirAviso();
  construirCajon();
  construirPanelCarrito();
  construirWhatsapp();
})();
