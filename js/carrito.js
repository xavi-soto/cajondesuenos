/* ==========================================================================
   El Cajón de Sueños · PÁGINA DEL CARRITO (compra de DEMOSTRACIÓN)
   4 pasos: carrito → entrega → pago → confirmación.
   No hay pasarela de pago, no se piden datos de tarjeta y no se guarda ningún
   dato personal: los formularios se vacían al terminar.
   ========================================================================== */
(function () {
  "use strict";
  var C = window.Cajon;
  var pasoActual = 1;
  var formEntrega = document.getElementById("form-entrega");
  var formPago = document.getElementById("form-pago");

  function modoEntrega() {
    var r = formEntrega.querySelector('input[name="entrega"]:checked');
    return r ? r.value : "tienda";
  }

  /* ---- Resumen (siempre visible) ---- */
  function pintarResumen() {
    var n = C.carrito.contar(), sub = C.carrito.subtotal();
    var envio = C.carrito.envio(modoEntrega());
    document.getElementById("r-libros-t").textContent = "Libros (" + n + ")";
    document.getElementById("r-subtotal").textContent = C.precio(sub);
    document.getElementById("r-envio").textContent =
      modoEntrega() === "tienda" ? "Gratis (recogida)" : (envio ? C.precio(envio) : "Gratis");
    document.getElementById("r-total").textContent = C.precio(sub + envio);
    document.getElementById("r-nota").textContent = C.carritoEnvioTexto();
    document.getElementById("r-continuar").hidden = pasoActual !== 1 || n === 0;
  }

  /* ---- Paso 1: líneas ---- */
  function pintarLineas() {
    var n = C.carrito.contar();
    document.getElementById("lineas").innerHTML = n ? C.carritoLineasHTML() : "";
    document.getElementById("carrito-vacio").hidden = n !== 0;
    document.getElementById("resumen").hidden = n === 0 && pasoActual !== 4;
  }

  /* ---- Cambiar de paso ---- */
  function irPaso(p, sinFoco) {
    if (p > 1 && p < 4 && C.carrito.contar() === 0) p = 1;
    pasoActual = p;
    document.querySelectorAll("[data-paso]").forEach(function (s) {
      s.hidden = parseInt(s.getAttribute("data-paso"), 10) !== p;
    });
    document.querySelectorAll("[data-paso-indicador]").forEach(function (li) {
      var n = parseInt(li.getAttribute("data-paso-indicador"), 10);
      li.classList.toggle("hecho", n < p);
      if (n === p) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    pintarLineas();
    pintarResumen();
    var h = document.getElementById("t-paso" + p);
    if (h && !sinFoco) { h.focus(); h.scrollIntoView({ block: "center" }); }
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-ir-paso]");
    if (b) irPaso(parseInt(b.getAttribute("data-ir-paso"), 10));
  });

  /* Envío a casa: pide dirección y quita "pagar al recoger" */
  formEntrega.addEventListener("change", function () {
    var casa = modoEntrega() === "casa";
    var dir = document.getElementById("campo-direccion");
    dir.hidden = !casa;
    dir.querySelector("input").required = casa;
    var recoger = document.getElementById("opcion-recoger");
    recoger.hidden = casa;
    if (casa && recoger.querySelector("input").checked) formPago.querySelector('input[value="tarjeta"]').checked = true;
    pintarResumen();
  });

  formEntrega.addEventListener("submit", function (ev) { ev.preventDefault(); irPaso(3); });

  formPago.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var n = C.carrito.contar();
    var total = C.carrito.subtotal() + C.carrito.envio(modoEntrega());
    var numero = "CS-" + new Date().getFullYear() + "-" + String(Math.floor(Math.random() * 9000) + 1000);
    document.getElementById("confirmacion-texto").textContent =
      "Pedido " + numero + " · " + n + (n === 1 ? " libro" : " libros") + " · " + C.precio(total) + ". " +
      (modoEntrega() === "tienda" ? "Te avisaríamos cuando esté listo para recoger en la librería." : "Te lo enviaríamos a casa en 2-3 días.");
    /* No se guarda nada: se vacían formularios y carrito */
    formEntrega.reset();
    formPago.reset();
    document.getElementById("campo-direccion").hidden = true;
    document.getElementById("opcion-recoger").hidden = false;
    C.carrito.vaciar();
    irPaso(4);
    document.getElementById("resumen").hidden = true;
  });

  /* Cambios en el carrito (+, −, quitar) */
  document.addEventListener("cajon:carrito", function () {
    if (pasoActual === 4) return;
    pintarLineas();
    pintarResumen();
  });

  irPaso(1, true);   /* al cargar no se mueve el foco */
})();
