// Se ejecuta antes de pintar la página: idioma y modo pestañas
// Idioma guardado (por defecto inglés) + modo pestañas
(function () {
  var l = "en";
  try { l = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (["en", "es", "pt"].indexOf(l) < 0) l = "en";
  document.documentElement.setAttribute("data-lang", l);
  document.documentElement.lang = l;
  document.documentElement.classList.add("js");
})();
  