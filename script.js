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
