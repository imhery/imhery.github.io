// ---- Idioma EN / ES / PT ----
(function () {
  const html = document.documentElement;
  const botones = [...document.querySelectorAll("[data-set-lang]")];
  function poner(l) {
    html.setAttribute("data-lang", l);
    html.lang = l;
    botones.forEach((b) => b.classList.toggle("on", b.dataset.setLang === l));
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  botones.forEach((b) => b.addEventListener("click", () => poner(b.dataset.setLang)));
  poner(html.getAttribute("data-lang"));
})();

// ---- Pestañas: una sección a la vez, sin recargar ----
(function () {
  const secciones = [...document.querySelectorAll("main > section")];
  const ids = secciones.map((s) => s.id);
  const links = [...document.querySelectorAll("nav .links a")];
  function mostrar(id) {
    if (!ids.includes(id)) id = ids[0];
    secciones.forEach((s) => s.classList.toggle("active", s.id === id));
    links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!ids.includes(id)) return;
    e.preventDefault();
    history.pushState(null, "", "#" + id);
    mostrar(id);
  });
  window.addEventListener("popstate", () => mostrar(location.hash.slice(1)));
  mostrar(location.hash.slice(1));
  // evita que el navegador salte al ancla al abrir con #seccion
  window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0), 0));
})();

  