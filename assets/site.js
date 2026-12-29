// Fußzeile aller Programmseiten: Impressum und Datenschutz.
(function () {
  var f = document.querySelector("footer");
  if (!f || f.querySelector(".recht")) return;
  var base = "https://dressler-apps.github.io/";
  f.insertAdjacentHTML("beforeend", ' <span class="recht">· <a href="' + base + 'impressum/">Impressum</a> · <a href="' + base + 'datenschutz/">Datenschutz</a></span>');
})();

// Gemeinsame Logik: DE/EN-Umschalter (nur bei <html class="bilingual">), Auswahl wird gemerkt.
(function () {
  var html = document.documentElement;
  if (!html.classList.contains("bilingual")) return;
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || "de";   // Deutsch ist Standard
  function apply(l) {
    html.lang = l;
    var b = document.querySelector(".lang");
    if (b) b.textContent = l === "de" ? "English" : "Deutsch";
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  apply(lang);
  document.addEventListener("click", function (e) {
    if (e.target.closest(".lang")) apply(html.lang === "de" ? "en" : "de");
  });
})();
