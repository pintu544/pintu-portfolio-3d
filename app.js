const PROJECTS = [
  { name: "TriageDesk", tag: "Atlassian Codegeist 2026 · Submitted", accent: "#f5c518",
    blurb: "Explainable, read-only issue triage inside Jira. Every score shows its reasons — priority, SLA risk, duplicates, owner suggestion. Deterministic, single read scope.",
    stack: "Forge · UI Kit · TypeScript · Jira API",
    live: "https://codegeist-triagedesk-preview.vercel.app", repo: "https://github.com/pintu544/codegeist-triagedesk" },
  { name: "HandoverCheck", tag: "Atlassian Codegeist 2026 · Submitted", accent: "#e5412d",
    blurb: "Checks whether a Jira issue has a backup expert before handover — so work never stalls when someone goes on leave.",
    stack: "Forge · Teamwork Graph · TypeScript",
    live: "https://devpost.com/software/handovercheck", repo: "https://github.com/pintu544/handovercheck" },
  { name: "FasalPool", tag: "Adaptics · Top 100, Round 2", accent: "#3ddc84",
    blurb: "Farmers pool their harvest to beat the mandi price. Hindi-first voice/text intake, net-after-transport maths, bilingual warnings. Selling alone ₹1,445/q vs pooled ₹1,837/q in the demo.",
    stack: "Vanilla JS · Node · Vercel · 29 tests",
    live: "https://fasalpool-adaptics.vercel.app", repo: "https://github.com/pintu544/fasalpool-adaptics" },
  { name: "Jopolo", tag: "3D product site · Live Three.js", accent: "#ff7ab6",
    blurb: "A sparkling-soda store built around a can floating in a live 3D drink — grab it, shake it into a fizz burst, flood flavours, fill a mixed fridge 12-pack.",
    stack: "Three.js · WebGL · Vanilla JS",
    live: "https://jopolo-soda.vercel.app", repo: "https://github.com/pintu544/jopolo-soda" },
  { name: "SignBridge", tag: "Accessibility · IRIS", accent: "#6ec3ff",
    blurb: "Two-way service-counter communication for Deaf visitors and staff: realtime sign captions, signing-avatar replies, transcript export.",
    stack: "WebRTC · TypeScript · Sign-Speak API",
    live: "https://signbridge-desk.vercel.app", repo: "https://github.com/pintu544/signbridge-desk" },
  { name: "Context War", tag: "Klymb Vibe Code · Submitted", accent: "#ffb020",
    blurb: "Minimal-proof eligibility agent: final policy beats draft, official correction beats record, cite at most five records. 37/37 tests.",
    stack: "TypeScript · Agent evals · Vercel",
    live: "https://context-war-klymb.vercel.app", repo: "https://github.com/pintu544/context-war-klymb" },
];
const STACK = ["React","TypeScript","Next.js","Node.js","Express","PostgreSQL","MongoDB","Python","FastAPI","Tailwind","Docker","AWS","CI/CD","Three.js","AI Agents","REST APIs","WebSockets","Git"];

document.documentElement.classList.add("js");
/* Cards + chips are static HTML (SEO/no-JS); PROJECTS/STACK kept as data. */
if (false) document.getElementById("projects").innerHTML = PROJECTS.map(p => `
  <article class="card reveal" style="--accent:${p.accent}">
    <p class="tag">${p.tag}</p><h3>${p.name}</h3><p>${p.blurb}</p>
    <p class="stack">${p.stack}</p>
    <p class="links"><a href="${p.live}" target="_blank" rel="noopener">Live ↗</a><a href="${p.repo}" target="_blank" rel="noopener">Code ↗</a></p>
  </article>`).join("");


const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = navigator.connection?.saveData;

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); e.target.addEventListener("transitionend", () => { e.target.classList.remove("reveal","in"); e.target.style.transitionDelay=""; }, { once: true }); io.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal, .timeline article, .steps li").forEach(el => { el.classList.add("reveal"); io.observe(el); });

// 3D tilt on cards
if (!reduced && matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    let raf = 0;
    card.addEventListener("pointerenter", () => card.style.transition = "transform .08s,border-color .45s");
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty("--mx", `${(x + .5) * 100}%`); card.style.setProperty("--my", `${(y + .5) * 100}%`);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`);
    });
    card.addEventListener("pointerleave", () => { card.style.transition = ""; card.style.transform = ""; });
  });
}

// Colour flood switcher (Jopolo flavour-switch energy, portfolio edition)
const FLOODS={yellow:0xf5c518,teal:0x2dd4bf,red:0xff5a3c};
let floodColor=FLOODS.yellow, coreRef=null, ringRef=null;
document.querySelectorAll(".flood-switch button").forEach(btn=>{
  btn.addEventListener("click",(e)=>{
    const apply=()=>{
    document.body.dataset.flood=btn.dataset.flood;
    floodColor=FLOODS[btn.dataset.flood];
    document.querySelectorAll(".flood-switch button").forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
    if(coreRef)coreRef.material.color.setHex(floodColor);
    if(ringRef)ringRef.material.color.setHex(floodColor);
    if(window.__renderStatic)window.__renderStatic();
    };
    if(!reduced && document.startViewTransition){const r=btn.getBoundingClientRect();document.documentElement.style.setProperty("--fx",`${r.left+r.width/2}px`);document.documentElement.style.setProperty("--fy",`${r.top+r.height/2}px`);document.startViewTransition(apply);}else apply();
  });
});

// Three.js agent graph hero
async function initScene() {
  const canvas = document.getElementById("scene");
  let THREE;
  try { THREE = await import("three"); } catch { return; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
  catch { return; }
  const mobile = innerWidth < 760;
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, .1, 100);
  camera.position.set(0, 0, 11);
  const group = new THREE.Group();
  group.position.x = mobile ? 0 : 2.6;
  scene.add(group);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.55, 1),
    new THREE.MeshBasicMaterial({ color: 0xf5c518, wireframe: true, transparent: true, opacity: .85 })
  );
  group.add(core); coreRef=core; core.material.color.setHex(floodColor);
  const inner = new THREE.Mesh(
    new THREE.IcosahedronGeometry(.85, 0),
    new THREE.MeshBasicMaterial({ color: 0xe5412d, wireframe: true, transparent: true, opacity: .9 })
  );
  group.add(inner);

  // Agent-graph nodes on a sphere + edges
  const N = mobile ? 260 : 620, R = 3.4;
  const pos = new Float32Array(N * 3), base = [];
  for (let i = 0; i < N; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(R * (0.82 + Math.random() * .36));
    base.push(v); pos.set([v.x, v.y, v.z], i * 3);
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const nodes = new THREE.Points(nodeGeo, new THREE.PointsMaterial({ color: 0xf2efe6, size: .055, transparent: true, opacity: .95 }));
  group.add(nodes);

  const edgePts = [];
  for (let i = 0; i < N; i++) for (let k = 1; k <= 56; k++) { const j = (i + k) % N;
    if (base[i].distanceTo(base[j]) < 1.05 && Math.random() < .5) edgePts.push(base[i], base[j]); }
  const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePts);
  group.add(new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0x1f6f6a, transparent: true, opacity: .45 })));

  // Orbit rings
  const rings = [];
  [[4.3, 0xf5c518, .5], [4.9, 0xe5412d, .35]].forEach(([r, c, o], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .012, 8, 140),
      new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o }));
    ring.rotation.x = Math.PI / 2.4 + i * .5; ring.rotation.y = i * .8;
    rings.push(ring); group.add(ring); if(i===0){ringRef=ring; ring.material.color.setHex(floodColor);}
  });

  let mx = 0, my = 0, tx = 0, ty = 0, dragging = false, px = 0, py = 0, vx = .0022, vy = .0012, scrollP = 0;
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  canvas.addEventListener("pointerdown", e => { dragging = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", e => {
    if (!dragging) return;
    vx = (e.clientX - px) * .00045; vy = (e.clientY - py) * .00045;
    group.rotation.y += vx * 6; group.rotation.x += vy * 6;
    px = e.clientX; py = e.clientY;
  });
  const endDrag = () => dragging = false;
  canvas.addEventListener("pointerup", endDrag); canvas.addEventListener("pointercancel", endDrag);
  addEventListener("scroll", () => { scrollP = Math.min(1, scrollY / innerHeight); }, { passive: true });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    group.position.x = innerWidth < 760 ? 0 : 2.6;
    group.position.y = innerWidth < 760 ? 1.6 : 0;
  }
  resize(); addEventListener("resize", resize);

  let visible = true;
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
  const clock = new THREE.Clock();
  if (reduced) { renderer.render(scene, camera); window.__renderStatic = () => renderer.render(scene, camera); addEventListener("resize", () => renderer.render(scene, camera)); return; }
  (function tick() {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = clock.getElapsedTime();
    if (!dragging) { group.rotation.y += vx + .0016; group.rotation.x += vy * .4; vx *= .96; vy *= .96; }
    tx += (mx - tx) * .045; ty += (my - ty) * .045;
    camera.position.x = tx * 1.6; camera.position.y = -ty * 1.1;
    camera.lookAt(group.position.x * .55, 0, 0);
    const s = 1 - scrollP * .35;
    group.scale.setScalar(s);
    group.position.y = (innerWidth < 760 ? 1.6 : 0) + Math.sin(t * .8) * .16 + scrollP * 2.2;
    core.rotation.y = t * .25; core.rotation.x = t * .14;
    inner.rotation.y = -t * .4; inner.rotation.z = t * .2;
    rings.forEach((r, i) => { r.rotation.z = t * (.12 + i * .07); });
    nodes.material.size = .05 + Math.sin(t * 2.2) * .012;
    renderer.render(scene, camera);
  })();
}
if (!saveData) (window.requestIdleCallback ? requestIdleCallback(() => initScene(), { timeout: 1200 }) : setTimeout(initScene, 60));
export { PROJECTS, STACK };

// Copy-email with toast feedback
const toast=document.querySelector(".toast");
document.querySelector(".copy-email")?.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText("pksharmagh4@gmail.com");toast.textContent="Email copied ✓";}
  catch{toast.textContent="pksharmagh4@gmail.com";}
  toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2600);
});
if(matchMedia("(pointer:coarse)").matches){const hint=document.querySelector(".hint");if(hint)hint.textContent="drag the graph · scroll · tap a flood";}

// Journey: scroll progress + chapter rail + colour shifts per chapter
const bar = document.getElementById("progress-bar");
const onScrollProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 0}%`;
};
addEventListener("scroll", onScrollProgress, { passive: true }); onScrollProgress();
const CHAPTER_FLOOD = { top: "yellow", origin: "yellow", college: "yellow", roads: "teal", worlds: "red", craft: "teal", next: "yellow" };
let userPickedFlood = false;
document.querySelectorAll(".flood-switch button").forEach(b => b.addEventListener("click", () => { userPickedFlood = true; }));
const railLinks = document.querySelectorAll(".rail a");
const chapterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const ch = e.target.dataset.chapter;
    railLinks.forEach(a => a.classList.toggle("active", a.dataset.chapter === ch));
    if (!userPickedFlood && CHAPTER_FLOOD[ch]) {
      document.body.dataset.flood = CHAPTER_FLOOD[ch];
      floodColor = FLOODS[CHAPTER_FLOOD[ch]];
      if (coreRef) coreRef.material.color.setHex(floodColor);
      if (ringRef) ringRef.material.color.setHex(floodColor);
      document.querySelectorAll(".flood-switch button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.flood === CHAPTER_FLOOD[ch])));
    }
  });
}, { rootMargin: "-42% 0px -42% 0px" });
document.querySelectorAll(".chapter").forEach(s => chapterIO.observe(s));

// Storyteller traveller: vehicle + label morph per chapter, travels with scroll
const VEHICLE = { top:["🌅","dawn"], origin:["🚲","school"], college:["🏍️","college"], roads:["🚗","work"], worlds:["🌙","night builds"], craft:["🛠️","workshop"], next:["🌄","sunrise"] };
const tv = document.getElementById("traveller-vehicle");
if (tv) {
  const emoji = tv.querySelector(".tv-emoji"), label = tv.querySelector(".tv-label");
  const move = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    tv.style.left = `${2 + p * 88}%`;
  };
  addEventListener("scroll", move, { passive: true }); move();
  const vio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const v = VEHICLE[e.target.dataset.chapter];
    if (v) { emoji.textContent = v[0]; label.textContent = v[1]; }
  }), { rootMargin: "-42% 0px -42% 0px" });
  document.querySelectorAll(".chapter").forEach(s => vio.observe(s));
}
