(() => {
  const P = window.PROJECTS, S = window.STUDENT, MAX = 3, KEY = "project-shelf-pins-v1";
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const ids = new Set(P.map(p => p.id));
  const skills = [...new Set(P.flatMap(p => p.skills))].map(s => [s, P.filter(p => p.skills.includes(s)).length]).sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0]));
  const clean = a => [...new Set(a)].filter(i => ids.has(i)).slice(0, MAX);
  const st = { mode: "after", recruiter: false, skill: "", q: "", sort: "new", pins: ["p3","p14"] };

  function load() {
    st.pins = ["p3","p14"];
    try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) st.pins = clean(v); } catch {}
    readHash();
  }
  // A shared link carries the chosen skill and pins, so the reader sees what the student chose.
  function readHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    st.recruiter = h.get("view") === "recruiter";
    if (st.recruiter) {
      st.mode = "after"; st.q = ""; st.sort = "new";
      st.skill = skills.some(s => s[0] === h.get("skill")) ? h.get("skill") : "";
      st.pins = clean((h.get("pins") || "").split(","));
    }
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st.pins)); } catch {} };
  const link = () => location.href.split("#")[0] + "#" + new URLSearchParams({ view: "recruiter", skill: st.skill, pins: st.pins.join(",") });
  let t; const say = m => { const e = $("#toast"); e.textContent = m; e.classList.add("on"); clearTimeout(t); t = setTimeout(() => e.classList.remove("on"), 3200); };

  const COL = ["#173b2f","#274690","#7a3b69","#8a4b08","#0b5563"], BG = ["#dff0d8","#dfe7fb","#f5dfee","#fbe8cf","#d7eef2"];
  function art(p) {
    const n = +p.id.slice(1), c = COL[n % 5], b = BG[n % 5]; let g = "";
    if (p.skills.includes("Data analysis")) for (let i = 0; i < 6; i++) { const h = 14 + (n * 7 + i * 17) % 44; g += `<rect x="${22+i*18}" y="${80-h}" width="11" height="${h}" fill="${c}"/>`; }
    else if (p.skills.includes("Web apps")) g = `<rect x="52" y="14" width="46" height="72" rx="6" fill="#fff" stroke="${c}" stroke-width="3"/><path d="M60 32h30M60 44h${12+n}M60 56h24" stroke="${c}" stroke-width="4"/>`;
    else if (p.skills.includes("AI tools")) g = `<rect x="24" y="22" width="66" height="24" rx="8" fill="#fff" stroke="${c}" stroke-width="3"/><rect x="58" y="56" width="68" height="24" rx="8" fill="${c}"/>`;
    else g = `<circle cx="58" cy="50" r="24" fill="${c}"/><path d="M72 76l26-46 26 46z" fill="#fff" stroke="${c}" stroke-width="3"/>`;
    return `<svg class="art" viewBox="0 0 150 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="150" height="100" fill="${b}"/>${g}</svg>`;
  }
  const when = d => new Date(d + "-15").toLocaleDateString("en-US", { month: "short", year: "numeric" });
  const meta = p => `<span class="tags">${p.skills.map(esc).join(", ")} · ${when(p.date)}</span>`;
  function found() {
    const q = st.q.trim().toLowerCase();
    return P.filter(p => (!st.skill || p.skills.includes(st.skill)) && (!q || (p.title + " " + p.text + " " + p.skills.join(" ")).toLowerCase().includes(q)))
      .sort((a, b) => st.sort === "az" ? a.title.localeCompare(b.title) : st.sort === "old" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  }
  const item = (p, edit) => `<article class="item"><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${meta(p)}${edit ? `<div class="acts"><button class="btn" data-pin="${p.id}" aria-label="Pin ${esc(p.title)}">Pin to shelf</button></div>` : ""}</div>${art(p)}</article>`;
  const pin = (id, edit, i) => { const p = P.find(x => x.id === id); return `<article class="pin">${art(p)}<div class="in"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>${meta(p)}${edit ? `<div class="acts"><button class="btn" data-unpin="${id}" aria-label="Unpin ${esc(p.title)}">Unpin</button>${i ? `<button class="btn" data-first="${id}" aria-label="Move ${esc(p.title)} earlier">Move earlier</button>` : ""}</div>` : ""}</div></article>`; };

  function results() {
    const list = found(), rest = list.filter(p => !st.pins.includes(p.id)), hidden = list.length - rest.length;
    const label = st.skill || st.q ? `${list.length} of ${P.length} projects match` : "All other projects";
    $("#results").innerHTML = `<h3 class="lab">${label}${hidden && (st.skill || st.q) ? ` (${hidden} on your shelf)` : ""}</h3>` +
      (list.length ? rest.map(p => item(p, true)).join("") || "<p class='sub'>Every match is already on your shelf.</p>" : `<div class="empty">No project matches that search.<br><button class="btn" id="clear">Clear search and filter</button></div>`);
  }
  function render() {
    $("#before").setAttribute("aria-pressed", st.mode === "before"); $("#after").setAttribute("aria-pressed", st.mode === "after");
    $(".seg").hidden = st.recruiter; $(".seg").style.display = st.recruiter ? "none" : "";
    const m = $("#main");
    if (st.mode === "before") { m.innerHTML = `<h2>Projects</h2><p class="sub">One list, newest first. No way to search it, filter it or choose what comes first.</p>${[...P].sort((a,b)=>b.date.localeCompare(a.date)).map(p => item(p)).join("")}`; return; }
    if (st.recruiter) {
      const list = P.filter(p => !st.skill || p.skills.includes(st.skill)), rest = list.filter(p => !st.pins.includes(p.id)).sort((a,b)=>b.date.localeCompare(a.date));
      const first = S.name.split(" ")[0];
      m.innerHTML = `<div class="rec row"><div><b>This is what a recruiter sees</b><br>from the link ${first} shared.</div><button class="btn" id="exit">Back to editing</button></div>
        <h2>${st.skill ? `${list.length} ${esc(st.skill)} projects` : "Projects"}</h2><p class="sub">${st.skill ? `${P.length} projects in total.` : `${P.length} projects.`}</p><br>
        ${st.pins.length ? `<h3 class="lab">Picked by ${first}</h3><div class="shelf">${st.pins.map(i => pin(i)).join("")}</div>` : ""}
        ${rest.length ? `<h3 class="lab">${st.skill ? `More in ${esc(st.skill)}` : "More projects"}</h3>${rest.map(p => item(p)).join("")}` : ""}
        ${st.skill ? `<button class="btn" id="all">Show all ${P.length} projects</button>` : ""}`;
      return;
    }
    let slots = st.pins.map((i, n) => pin(i, true, n)).join("");
    for (let i = st.pins.length; i < MAX; i++) slots += `<div class="slot">Empty spot.<br>Pin a project from the list below.</div>`;
    m.innerHTML = `<div class="row"><h2>Projects</h2><div class="row"><button class="btn" id="prev">Preview as recruiter</button><button class="btn dark" id="copy">Copy tailored link</button></div></div>
      <p class="sub">Pin up to ${MAX} projects and pick a skill to match the job. The link opens on exactly that.</p><br>
      <h3 class="lab">Your shelf (${st.pins.length} of ${MAX})</h3><div class="shelf">${slots}</div>
      <div class="tools"><input id="q" type="search" aria-label="Search projects" placeholder="Search projects" value="${esc(st.q)}"><select id="sort" aria-label="Sort projects"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="az">Title A to Z</option></select></div>
      <div class="chips" role="group" aria-label="Filter by skill">${skills.map(([s, n]) => `<button class="chip" data-skill="${esc(s)}" aria-pressed="${st.skill === s}">${esc(s)} <span>${n}</span></button>`).join("")}</div><div id="results"></div>`;
    $("#sort").value = st.sort; results();
  }
  const focus = s => { const e = $(s); if (e) e.focus({ preventScroll: true }); };

  document.addEventListener("input", e => { if (e.target.id === "q") { st.q = e.target.value; results(); } });
  document.addEventListener("change", e => { if (e.target.id === "sort") { st.sort = e.target.value; results(); } });
  document.addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset, title = id => P.find(p => p.id === id).title;
    if (b.id === "before" || b.id === "after") { st.mode = b.id; render(); }
    else if (d.skill) { st.skill = st.skill === d.skill ? "" : d.skill; render(); focus(`[data-skill="${d.skill}"]`); }
    else if (d.pin) {
      if (st.pins.length >= MAX) return say(`Your shelf holds ${MAX}. Unpin one first.`);
      st.pins.push(d.pin); save(); render(); focus(`[data-unpin="${d.pin}"]`); say(`Pinned ${title(d.pin)}`);
    } else if (d.unpin) { st.pins = st.pins.filter(i => i !== d.unpin); save(); render(); focus("#q"); say(`Unpinned ${title(d.unpin)}`); }
    else if (d.first) { const i = st.pins.indexOf(d.first); st.pins.splice(i, 1); st.pins.splice(i - 1, 0, d.first); save(); render(); focus(`[data-unpin="${d.first}"]`); }
    else if (b.id === "clear") { st.q = ""; st.skill = ""; render(); focus("#q"); }
    else if (b.id === "prev") { location.hash = link().split("#")[1]; scrollTo(0, 0); }
    else if (b.id === "exit") { history.replaceState(null, "", location.pathname + location.search); st.recruiter = false; load(); render(); }
    else if (b.id === "all") { const h = new URLSearchParams(location.hash.slice(1)); h.set("skill", ""); location.hash = h; }
    else if (b.id === "copy") { try { await navigator.clipboard.writeText(link()); say(st.skill ? `Link copied. It opens on your ${st.skill} projects.` : "Link copied. Pick a skill first to tailor it to a job."); } catch { prompt("Copy this link", link()); } }
  });
  addEventListener("hashchange", () => { readHash(); render(); });
  $("#av").textContent = S.initials; $("#nm").textContent = S.name; $("#ln").textContent = S.line; $("#ab").textContent = S.about;
  load(); render();
})();
