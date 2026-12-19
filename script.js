const USER = "eduardotravi";
const box = document.getElementById("repos");
document.getElementById("year").textContent = new Date().getFullYear();

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(repos => {
    const list = repos
      .filter(r => !r.fork && !r.archived && r.name.toLowerCase() !== `${USER}.github.io` && r.name !== USER)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 12);

    if (!list.length) {
      box.innerHTML = `<p class="muted">Em breve: meus primeiros projetos públicos aparecerão aqui automaticamente.</p>`;
      return;
    }
    box.innerHTML = list.map(r => `
      <a class="card" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <h3>${esc(r.name)}</h3>
        <p>${esc(r.description || "Sem descrição.")}</p>
        <div class="meta">
          ${r.language ? `<span>● ${esc(r.language)}</span>` : ""}
          <span>★ ${r.stargazers_count}</span>
        </div>
      </a>`).join("");
  })
  .catch(() => {
    box.innerHTML = `<p class="muted">Não foi possível carregar os projetos agora. Veja direto no <a href="https://github.com/${USER}?tab=repositories">GitHub</a>.</p>`;
  });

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
