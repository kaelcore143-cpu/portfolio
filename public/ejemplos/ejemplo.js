/* Común a los sitios de ejemplo: los botones de contacto no salen del ejemplo, solo explican qué harían. */
(function () {
  var t, box;
  function aviso(msg) {
    if (!box) {
      box = document.createElement("div");
      box.setAttribute("role", "status");
      box.style.cssText =
        "position:fixed;left:50%;bottom:" + (document.querySelector(".pedido") ? 92 : 22) + "px;transform:translateX(-50%);z-index:99;max-width:88vw;width:max-content;padding:13px 20px;border-radius:12px;background:#111;color:#fff;font:500 15px/1.4 system-ui,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.35);transition:opacity .25s;text-align:center";
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.style.opacity = 1;
    clearTimeout(t);
    t = setTimeout(function () { box.style.opacity = 0; }, 3200);
  }
  window.aviso = aviso;
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-aviso]");
    if (el) {
      e.preventDefault();
      aviso(el.getAttribute("data-aviso"));
      return;
    }
    // Anclas internas: se desplaza solo el ejemplo, nunca la página que lo muestra.
    var a = e.target.closest('a[href^="#"]');
    var meta = a && document.getElementById(a.hash.slice(1));
    if (!meta) return;
    e.preventDefault();
    window.scrollTo(0, a.hash === "#inicio" ? 0 : meta.getBoundingClientRect().top + window.scrollY - 70);
  });
})();
