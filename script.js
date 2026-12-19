document.getElementById("year").textContent = new Date().getFullYear();

/* idioma: inglês é o padrão (HTML); português via dicionário */
const lang = (() => {
  const PT = window.I18N_PT || {}, UI = window.I18N_UI || {};
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const wa = document.getElementById("wa"), btn = document.querySelector(".menu-btn");
  let current = "en";
  function apply(l) {
    current = l === "pt" ? "pt" : "en";
    document.documentElement.lang = current === "pt" ? "pt-BR" : "en";
    nodes.forEach(el => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = current === "pt" && PT[el.dataset.i18n] ? PT[el.dataset.i18n] : el.dataset.en;
    });
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === current));
    const ui = UI[current];
    if (wa) wa.href = "https://wa.me/5554992451227?text=" + ui.wa;
    const stats = document.querySelector(".stats"); if (stats) stats.setAttribute("aria-label", ui.stats);
    if (btn) btn.setAttribute("aria-label", btn.getAttribute("aria-expanded") === "true" ? ui.close : ui.open);
    try { localStorage.setItem("lang", current); } catch (e) {}
    if (window.refreshThemeLabel) window.refreshThemeLabel();
  }
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => apply(b.dataset.lang)));
  let initial = new URLSearchParams(location.search).get("lang");
  try { initial = initial || localStorage.getItem("lang"); } catch (e) {}
  if (initial === "pt") apply("pt");
  return () => current;
})();

/* tema claro / escuro */
(() => {
  const root = document.documentElement, btn = document.querySelector(".theme-btn"), meta = document.querySelector('meta[name="theme-color"]');
  if (!btn) return;
  const LABEL = { en: { light: "Switch to light theme", dark: "Switch to dark theme" }, pt: { light: "Mudar para o tema claro", dark: "Mudar para o tema escuro" } };
  const current = () => root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  function paint() {
    const t = current();
    btn.setAttribute("aria-label", LABEL[lang()][t === "dark" ? "light" : "dark"]);
    if (meta) meta.setAttribute("content", t === "light" ? "#f7f9fc" : "#0b0f17");
  }
  window.refreshThemeLabel = paint;
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    paint();
  });
  paint();
})();

/* menu mobile */
(() => {
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
  if (!btn || !nav) return;
  const set = open => {
    nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open);
    const ui = (window.I18N_UI || {})[lang()] || { open: "Open menu", close: "Close menu" };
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
