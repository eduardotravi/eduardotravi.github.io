document.getElementById("year").textContent = new Date().getFullYear();

/* idioma (PT-BR / EN) */
const lang = (() => {
  const EN = window.I18N_EN || {}, UI = window.I18N_UI || {};
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const wa = document.getElementById("wa"), btn = document.querySelector(".menu-btn");
  let current = "pt";
  function apply(l) {
    current = l === "en" ? "en" : "pt";
    document.documentElement.lang = current === "en" ? "en" : "pt-BR";
    nodes.forEach(el => {
      if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
      el.innerHTML = current === "en" && EN[el.dataset.i18n] ? EN[el.dataset.i18n] : el.dataset.pt;
    });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === current));
    const ui = UI[current] || UI.pt;
    if (wa) wa.href = "https://wa.me/5554992451227?text=" + ui.wa;
    const stats = document.querySelector(".stats"); if (stats) stats.setAttribute("aria-label", ui.stats);
    if (btn) btn.setAttribute("aria-label", btn.getAttribute("aria-expanded") === "true" ? ui.close : ui.open);
    try { localStorage.setItem("lang", current); } catch (e) {}
  }
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));
  let initial = new URLSearchParams(location.search).get("lang");
  try { initial = initial || localStorage.getItem("lang"); } catch (e) {}
  initial = initial || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (initial === "en") apply("en");
  return () => current;
})();

/* menu mobile */
(() => {
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
  if (!btn || !nav) return;
  const set = open => {
    nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open);
    const ui = (window.I18N_UI || {})[lang()] || { open: "Abrir menu", close: "Fechar menu" };
    btn.setAttribute("aria-label", open ? ui.close : ui.open);
  };
  btn.addEventListener("click", () => set(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
})();

/* animação de entrada + link ativo */
(() => {
  document.documentElement.classList.replace("no-js", "js");
  const items = document.querySelectorAll("section > *, .timeline > li");
  items.forEach(el => el.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  items.forEach(el => io.observe(el));

  const links = [...document.querySelectorAll("nav a")];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => so.observe(s));
})();
