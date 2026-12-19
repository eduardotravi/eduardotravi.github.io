document.getElementById("year").textContent = new Date().getFullYear();

/* menu mobile */
(() => {
  const btn = document.querySelector(".menu-btn"), nav = document.getElementById("menu");
  if (!btn || !nav) return;
  const set = open => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu"); };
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
