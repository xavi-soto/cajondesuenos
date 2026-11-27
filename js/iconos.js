/* ==========================================================================
   El Cajón de Sueños · ICONOS
   Sprite SVG propio (24×24, trazo 2px, terminaciones rectas).
   Se inyecta en línea para que funcione también abriendo los HTML con doble
   clic (file://), donde los <use> a archivos externos se bloquean.
   Uso en HTML:  <svg class="icono" aria-hidden="true"><use href="#i-libro"></use></svg>
   Uso en JS:    Cajon.icono("libro")
   ========================================================================== */
(function () {
  "use strict";

  var simbolos = {
    /* --- Secciones --- */
    "cajon":     '<rect x="3" y="4" width="18" height="16"/><path d="M3 12h18M10 8h4M10 16h4"/>',
    "libro":     '<path d="M12 6.5C10 5 6.5 4.5 3 5v14c3.5-.5 7 0 9 1.5 2-1.5 5.5-2 9-1.5V5c-3.5-.5-7 0-9 1.5zM12 6.5v14"/>',
    "sello":     '<circle cx="12" cy="9.5" r="6.5"/><path d="M8.5 15l-1.5 6 5-2.5 5 2.5-1.5-6"/><path d="M12 6.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1.1-2 1.1.4-2.2-1.6-1.5 2.2-.3z"/>',
    "lapiz":     '<path d="M4 20v-4L15.5 4.5l4 4L8 20zM13 7l4 4"/>',
    "bocadillos":'<path d="M3 4h11v8H8l-3 3v-3H3zM17 8h4v8h-2v3l-3-3h-6v-2"/>',
    "ubicacion": '<path d="M12 21s-7-6.5-7-11.5a7 7 0 0 1 14 0C19 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',

    /* --- Interfaz --- */
    "flecha":    '<path d="M7 17L17 7M9 7h8v8"/>',
    "derecha":   '<path d="M4 12h15M13 6l6 6-6 6"/>',
    "cerrar":    '<path d="M6 6l12 12M18 6L6 18"/>',
    "menu":      '<path d="M4 6h16M4 12h16M4 18h16"/>',
    "filtro":    '<path d="M4 6h16M7 12h10M10 18h4"/>',
    "estrella":  '<path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>',
    "check":     '<path d="M4 12.5l5 5L20 6.5"/>',
    "chat":      '<path d="M4.5 20l1.2-3.6A8.2 8.2 0 1 1 8.6 19z"/><path d="M9.2 8.2l1.6-.4.9 2.1-1 .8a5 5 0 0 0 2.6 2.6l.8-1 2.1.9-.4 1.6c-3.4.3-6.9-3.2-6.6-6.6z"/>',
    "bolsa":     '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
    "mas":       '<path d="M12 5v14M5 12h14"/>',
    "menos":     '<path d="M5 12h14"/>',
    "papelera":  '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    "camion":    '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    "tienda":    '<path d="M3 10l2-6h14l2 6M4 10v10h16V10M3 10h18M9 20v-6h6v6"/>',
    "tarjeta":   '<rect x="2" y="5" width="20" height="14"/><path d="M2 10h20M6 15h4"/>',
    "calendario":'<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    "reloj":     '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "personas":  '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3 3 3 6"/>',
    "nivel-empieza": '<rect x="4" y="14" width="4" height="6" fill="currentColor"/><rect x="10" y="10" width="4" height="10"/><rect x="16" y="5" width="4" height="15"/>',
    "nivel-soltura": '<rect x="4" y="14" width="4" height="6" fill="currentColor"/><rect x="10" y="10" width="4" height="10" fill="currentColor"/><rect x="16" y="5" width="4" height="15" fill="currentColor"/>',

    /* --- Temas --- */
    "brujula":   '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    "lupa":      '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    "destello":  '<path d="M12 3c.8 5.5 3.5 8.2 9 9-5.5.8-8.2 3.5-9 9-.8-5.5-3.5-8.2-9-9 5.5-.8 8.2-3.5 9-9z"/>',
    "vineta":    '<path d="M3 4h18v11H11l-5 5v-5H3zM7 8h10M7 11h6"/>',
    "brote":     '<path d="M12 21V11M12 11c0-4-3-6.5-8-6.5 0 4.5 3 6.5 8 6.5zM12 14c0-3.5 2.5-6 8-6 0 4-3 6-8 6z"/>',
    "bombilla":  '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',

    /* --- Ánimos del Cajón --- */
    "reir":      '<circle cx="12" cy="12" r="9"/><path d="M8 14c1.5 2.5 6.5 2.5 8 0M8.5 9.5h1.5M14 9.5h1.5"/>',
    "corazon":   '<path d="M12 20C5 15 3 11 3 8a4.5 4.5 0 0 1 9-2 4.5 4.5 0 0 1 9 2c0 3-2 7-9 12z"/>',
    "dado":      '<rect x="4" y="4" width="16" height="16"/><circle cx="8.5" cy="8.5" r="1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',

    /* --- Decorativos --- */
    "nube":      '<path d="M7 18h10a4 4 0 0 0 .5-8A5.5 5.5 0 0 0 7 9.5 4.3 4.3 0 0 0 7 18z"/>',
    "lomos":     '<rect x="3" y="6" width="4" height="14"/><rect x="7" y="3" width="4" height="17"/><path d="M13 7.5l3.8-1 3.4 13-3.8 1z"/><path d="M3 10h4M7 8h4"/>'
  };

  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
  Object.keys(simbolos).forEach(function (id) {
    sprite += '<symbol id="i-' + id + '" viewBox="0 0 24 24">' + simbolos[id] + '</symbol>';
  });
  sprite += '</svg>';

  function inyectar() {
    if (document.getElementById("sprite-iconos")) return;
    var cont = document.createElement("div");
    cont.id = "sprite-iconos";
    cont.innerHTML = sprite;
    document.body.insertBefore(cont, document.body.firstChild);
  }

  if (document.body) inyectar();
  else document.addEventListener("DOMContentLoaded", inyectar);

  window.Cajon = window.Cajon || {};
  window.Cajon.iconos = Object.keys(simbolos);
  /* Devuelve el marcado de un icono decorativo */
  window.Cajon.icono = function (nombre, clase) {
    return '<svg class="icono' + (clase ? " " + clase : "") + '" aria-hidden="true" focusable="false"><use href="#i-' + nombre + '"></use></svg>';
  };
})();
