"use strict";
// MIND : catalogue de vidéos éducatives YouTube en français, rangées par univers.
// Les données viennent de catalogue.js (window.CATALOGUE). Chaque entrée :
// id (YouTube), t titre, c chaîne, d durée (s), v vues, a âge approx. (jours), th univers, s passages sponsorisés [[début, fin], …].
const topics = ["Histoire", "Philosophie", "Science", "Mystères", "Développement personnel", "Sciences de pointe", "Sujets qui marquent", "Psychologie"];
const blurbs = {
  Histoire: "Rois, empires, guerres et révolutions racontés par les meilleurs vulgarisateurs.",
  Philosophie: "Grandes questions, esprit critique et penseurs, expliqués simplement.",
  Science: "Physique, biologie, espace, maths : comprendre comment marche le monde.",
  Mystères: "Énigmes, légendes et phénomènes étranges, examinés avec méthode.",
  "Développement personnel": "Émotions, confiance en soi, sommeil, mémoire, écrans : mieux se connaître et mieux apprendre.",
  "Sciences de pointe": "Physique quantique, relativité, cosmologie, Gödel, conscience : les idées les plus vertigineuses, expliquées par des chercheurs.",
  Psychologie: "Attachement, amour, peur, mémoire, manipulation, foules, animaux, méchants de cinéma : comprendre ce qui se passe dans nos têtes.",
  "Sujets qui marquent": "Génocides, bombes atomiques, esclavage, dictatures, attentats : comprendre les pages les plus dures de l’histoire. Certaines vidéos contiennent des témoignages et des images difficiles.",
};
const allVideos = (window.CATALOGUE || []).filter((v) => topics.includes(v.th));
const byId = new Map(allVideos.map((v) => [v.id, v]));

/* ---------- Espaces par âge ----------
   MIND Junior : moins de 16 ans, seulement les vidéos des chaînes jeunesse (v.j).
   MIND 16+ : à partir de 16 ans, tout le catalogue. On peut aussi choisir Junior.
   Un profil Junior qui fête ses 16 ans découvre peu à peu les vidéos 16+ pendant un an, puis passe en 16+.
   Le profil (mois et année de naissance) reste sur l'appareil : rien n'est envoyé. */
const ADULT_AGE = 16;
let profile = (() => { try { return JSON.parse(localStorage.getItem("mind-profile")); } catch { return null; } })();
function ageInMonths(birth) {
  const [y, m] = String(birth || "").split("-").map(Number);
  if (!y || !m) return null;
  const now = new Date();
  return (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
}
const hashUnit = (id) => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return (h % 1000) / 1000; };
function spaceInfo() {
  const months = ageInMonths(profile?.birth);
  if (months == null) return { space: "junior", share: 0, canAdult: false };
  const canAdult = months >= ADULT_AGE * 12;
  if (!canAdult) return { space: "junior", share: 0, canAdult };
  if (profile.space === "plus") return { space: "plus", share: 1, canAdult };
  // Profil Junior qui a passé 16 ans : ouverture progressive sur 12 mois.
  const share = profile.grownUp ? Math.min(1, (months - ADULT_AGE * 12 + 1) / 12) : 0;
  return { space: share >= 1 ? "plus" : "junior", share, canAdult };
}
let videos = allVideos;
function applySpace() {
  const info = spaceInfo();
  if (profile && info.space === "plus" && profile.space !== "plus" && profile.grownUp) { profile.space = "plus"; saveProfile(); }
  videos = info.space === "plus" ? allVideos : allVideos.filter((v) => v.j || hashUnit(v.id) < info.share);
  document.body.dataset.space = info.space;
  const badge = document.getElementById("space");
  if (badge) {
    badge.textContent = info.space === "plus" ? "Espace 16+" : "MIND Junior";
    badge.hidden = !profile;
  }
}
function saveProfile() { try { localStorage.setItem("mind-profile", JSON.stringify(profile)); } catch { /* stockage indisponible */ } }
const PAGE = 36;

const find = (selector) => document.querySelector(selector);
const content = find("#content");
const search = find("#search");
const themes = find("#themes");
const toggle = find("#toggle");
const dialog = find("#preview");
const frameBox = find("#preview-youtube");
const pages = {
  feed: ["Pour vous", "Une sélection de vidéos éducatives en français, choisie pour toi."],
  inspiration: ["Que veux-tu découvrir aujourd’hui ?", "Choisis un univers."],
  suggestions: ["Suggestions", "Des vidéos proches de ce que tu as déjà regardé."],
  creer: ["Créer un cours", "Décris un sujet : MIND prépare un brouillon privé de 3 scènes narrées."],
  parents: ["Espace parents", "Ce que MIND fait pour vos enfants, et ce que vous pouvez régler de votre côté."],
  historique: ["Historique", "Les vidéos que tu as ouvertes."],
  bibliotheque: ["Bibliothèque", "Les vidéos que tu as enregistrées."],
};

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}
applySpace();
const visible = (id) => videos.some((v) => v.id === id);
let saved = read("mind-library", []).filter((id) => byId.has(id));
let history = read("mind-history", []).filter((id) => byId.has(id));
let sort = read("mind-sort", "populaires");
let topic = "";
let shown = PAGE;
let currentList = [];
let current = null;

const normalize = (value) => value.toLocaleLowerCase("fr").normalize("NFD").replace(/\p{Diacritic}/gu, "");
const activePage = () => Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : "feed";
const fmtDuration = (s) => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}` : `${m}:${String(r).padStart(2, "0")}`; };
const fmtViews = (n) => n >= 1e6 ? `${(n / 1e6).toLocaleString("fr", { maximumFractionDigits: 1 })} M de vues` :
  n >= 1e3 ? `${Math.round(n / 1e3).toLocaleString("fr")} k vues` : `${n} vues`;
const fmtAge = (days) => days < 1 ? "aujourd’hui" : days < 30 ? `il y a ${days} j` : days < 365 ? `il y a ${Math.round(days / 30)} mois` :
  `il y a ${Math.round(days / 365)} an${Math.round(days / 365) > 1 ? "s" : ""}`;
const meta = (v) => [v.c, v.v ? fmtViews(v.v) : "", v.a != null ? fmtAge(v.a) : ""].filter(Boolean).join(" · ");
const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sorters = {
  populaires: (a, b) => b.v - a.v,
  recentes: (a, b) => (a.a ?? 1e9) - (b.a ?? 1e9),
  courtes: (a, b) => a.d - b.d,
};

function button(label, action, style = "secondary") {
  const el = document.createElement("button");
  el.type = "button";
  el.className = style;
  el.textContent = label;
  el.addEventListener("click", action);
  return el;
}

function setThemes(open) {
  themes.hidden = !open;
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setThemes(themes.hidden));
themes.addEventListener("keydown", (event) => { if (event.key === "Escape") { setThemes(false); toggle.focus(); } });

function selectTopic(value) {
  topic = value;
  search.value = "";
  shown = PAGE;
  setThemes(false);
  if (activePage() !== "feed") location.hash = "feed"; else render();
  window.scrollTo(0, 0);
}
search.addEventListener("input", () => {
  topic = "";
  shown = PAGE;
  if (activePage() !== "feed") location.hash = "feed"; else render();
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#surprise") { surprise(); return; }
  shown = PAGE;
  render();
  window.scrollTo(0, 0);
});

/* ---------- Lecteur YouTube avec saut des passages sponsorisés ---------- */
let ytReady = null;
function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(true);
  ytReady ??= new Promise((resolve) => {
    const done = () => resolve(Boolean(window.YT?.Player));
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { previous?.(); done(); };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => resolve(false);
    document.head.append(script);
    setTimeout(done, 6000);
  });
  return ytReady;
}

async function sha256Prefix(text) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 4);
}
// Met à jour les passages sponsorisés depuis SponsorBlock (base collaborative), sans envoyer l’identifiant exact de la vidéo.
async function refreshSegments(video) {
  try {
    const prefix = await sha256Prefix(video.id);
    const url = `https://sponsor.ajay.app/api/skipSegments/${prefix}?categories=${encodeURIComponent('["sponsor","selfpromo"]')}`;
    const res = await fetch(url, { referrerPolicy: "no-referrer" });
    if (!res.ok) return;
    const hit = (await res.json()).find((item) => item.videoID === video.id);
    if (hit) video.s = hit.segments.map((s) => [Number(s.segment[0]), Number(s.segment[1])]).filter(([a, b]) => b > a);
  } catch { /* on garde les passages connus */ }
}

let player = null;
let watcher = 0;
let skipNote = 0;
function stopPlayer() {
  clearInterval(watcher);
  clearTimeout(skipNote);
  try { player?.destroy(); } catch { /* déjà détruit */ }
  player = null;
  controls.hidden = true;
  if (document.fullscreenElement) document.exitFullscreen?.();
  frameBox.replaceChildren();
}

/* Contrôles MIND : la barre de contrôle YouTube est désactivée (paramètre controls=0, autorisé par YouTube)
   et remplacée par ces boutons, pilotés par l'API officielle du lecteur. Le lecteur lui-même n'est ni masqué ni modifié. */
const controls = find("#controls");
const seek = find("#c-seek");
let seeking = false;
function updateControls() {
  if (!player?.getCurrentTime) return;
  const t = player.getCurrentTime() || 0, d = player.getDuration() || current?.d || 0;
  const playing = player.getPlayerState?.() === 1;
  find("#c-play").textContent = playing ? "❚❚" : "▶";
  find("#c-play").setAttribute("aria-label", playing ? "Pause" : "Lecture");
  const muted = player.isMuted?.();
  find("#c-mute").textContent = muted ? "🔇" : "🔊";
  find("#c-mute").setAttribute("aria-label", muted ? "Remettre le son" : "Couper le son");
  find("#c-time").textContent = fmtDuration(Math.floor(t));
  find("#c-dur").textContent = fmtDuration(Math.floor(d));
  seek.max = String(Math.floor(d));
  if (!seeking) seek.value = String(Math.floor(t));
}
find("#c-play").addEventListener("click", () => {
  if (!player?.getPlayerState) return;
  if (player.getPlayerState() === 1) player.pauseVideo(); else player.playVideo();
  setTimeout(updateControls, 150);
});
const jump = (delta) => { if (player?.getCurrentTime) { player.seekTo(Math.max(0, player.getCurrentTime() + delta), true); updateControls(); } };
find("#c-back").addEventListener("click", () => jump(-10));
find("#c-fwd").addEventListener("click", () => jump(10));
find("#c-mute").addEventListener("click", () => {
  if (!player?.isMuted) return;
  if (player.isMuted()) player.unMute(); else player.mute();
  setTimeout(updateControls, 100);
});
find("#c-full").addEventListener("click", () => {
  const box = find("#preview-player");
  if (document.fullscreenElement) document.exitFullscreen?.();
  else (box.requestFullscreen || box.webkitRequestFullscreen)?.call(box);
});
seek.addEventListener("input", () => { seeking = true; find("#c-time").textContent = fmtDuration(Number(seek.value)); });
seek.addEventListener("change", () => { seeking = false; player?.seekTo?.(Number(seek.value), true); });

function plainEmbed(video) {
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?rel=0&playsinline=1&iv_load_policy=3&autoplay=1&hl=fr`;
  frame.title = video.t;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frameBox.replaceChildren(frame);
}

function showSkip(seconds) {
  const note = find("#preview-skip");
  note.textContent = `Passage sponsorisé sauté (${Math.round(seconds)} s)`;
  note.classList.add("on");
  clearTimeout(skipNote);
  skipNote = setTimeout(() => note.classList.remove("on"), 3500);
}

async function play(video) {
  stopPlayer();
  const target = document.createElement("div");
  frameBox.replaceChildren(target);
  refreshSegments(video);
  if (!(await loadYouTube()) || current !== video) { if (current === video) plainEmbed(video); return; }
  player = new YT.Player(target, {
    host: "https://www.youtube-nocookie.com",
    videoId: video.id,
    playerVars: { controls: 0, rel: 0, playsinline: 1, iv_load_policy: 3, autoplay: 1, hl: "fr", cc_lang_pref: "fr" },
    events: {
      onReady: (event) => { event.target.playVideo(); controls.hidden = false; updateControls(); },
      onStateChange: (event) => { updateControls(); if (event.data === 0 && current === video) playNext(); },
    },
  });
  watcher = setInterval(() => {
    updateControls();
    if (!player?.getCurrentTime || !video.s?.length) return;
    const t = player.getCurrentTime();
    const seg = video.s.find(([a, b]) => t >= a && t < b - 0.5);
    if (seg) { player.seekTo(seg[1], true); showSkip(seg[1] - seg[0]); }
  }, 400);
}

function updateSaveButton() {
  const b = find("#preview-save");
  const on = current && saved.includes(current.id);
  b.setAttribute("aria-pressed", String(Boolean(on)));
  b.textContent = on ? "✓ Enregistrée" : "＋ Enregistrer";
}
find("#preview-save").addEventListener("click", () => {
  if (!current) return;
  toggleSaved(current.id);
  updateSaveButton();
});
function playNext() {
  const list = currentList.length > 1 ? currentList : videos.filter((v) => v.th === current?.th);
  const i = list.indexOf(current);
  openVideo(list[(i + 1) % list.length]);
}
find("#preview-next").addEventListener("click", playNext);
dialog.addEventListener("close", () => { stopPlayer(); current = null; if (["historique", "bibliotheque", "suggestions"].includes(activePage())) render(); });

function openVideo(video) {
  if (!video) return;
  current = video;
  history = [video.id, ...history.filter((id) => id !== video.id)].slice(0, 200);
  save("mind-history", history);
  dialog.dataset.theme = video.th;
  find("#preview-theme").textContent = video.th;
  find("#preview-title").textContent = video.t;
  find("#preview-meta").textContent = `${meta(video)} · ${fmtDuration(video.d)}`;
  find("#preview-skip").textContent = video.s?.length ? "Les passages sponsorisés de cette vidéo sont sautés automatiquement." : "";
  find("#preview-skip").classList.toggle("on", Boolean(video.s?.length));
  updateSaveButton();
  if (!dialog.open) dialog.showModal();
  play(video);
}

function surprise() {
  const pool = videos.filter((v) => !history.includes(v.id) && (!topic || v.th === topic));
  const pick = (pool.length ? pool : videos)[Math.floor(Math.random() * (pool.length || videos.length))];
  window.history.replaceState(null, "", "#feed");
  render();
  openVideo(pick);
}

function toggleSaved(id) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [id, ...saved];
  save("mind-library", saved);
}

/* ---------- Affichage ---------- */
function cards(items, emptyText, paged = true) {
  currentList = items;
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = emptyText;
    content.append(empty);
    return;
  }
  const grid = document.createElement("div");
  grid.className = "grid";
  for (const video of paged ? items.slice(0, shown) : items) {
    const card = find("#card").content.cloneNode(true);
    card.querySelector(".card").dataset.theme = video.th;
    const img = card.querySelector("img");
    img.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`;
    card.querySelector(".duration").textContent = fmtDuration(video.d);
    card.querySelector(".category").textContent = video.th;
    card.querySelector("strong").textContent = video.t;
    card.querySelector(".meta").textContent = meta(video);
    card.querySelector(".open").addEventListener("click", () => openVideo(video));
    const bookmark = card.querySelector(".bookmark");
    const update = () => {
      const on = saved.includes(video.id);
      bookmark.setAttribute("aria-pressed", String(on));
      bookmark.setAttribute("aria-label", `${on ? "Retirer de la bibliothèque" : "Enregistrer"} : ${video.t}`);
      bookmark.textContent = on ? "✓" : "＋";
    };
    update();
    bookmark.addEventListener("click", () => { toggleSaved(video.id); if (activePage() === "bibliotheque") render(); else update(); });
    grid.append(card);
  }
  content.append(grid);
  if (paged && items.length > shown) {
    const more = button(`Voir plus de vidéos (${items.length - shown} restantes)`, () => { shown += PAGE; render(); }, "secondary more");
    content.append(more);
  }
}

function toolbar(count) {
  const bar = document.createElement("div");
  bar.className = "toolbar";
  const label = document.createElement("span");
  label.textContent = `${count.toLocaleString("fr")} vidéo${count > 1 ? "s" : ""}`;
  const group = document.createElement("div");
  group.className = "sort";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "Trier les vidéos");
  for (const [key, name] of [["populaires", "Populaires"], ["recentes", "Récentes"], ["courtes", "Plus courtes"]]) {
    const b = button(name, () => { sort = key; save("mind-sort", sort); shown = PAGE; render(); }, "chip");
    b.setAttribute("aria-pressed", String(sort === key));
    group.append(b);
  }
  bar.append(label, group);
  content.append(bar);
}

// Pour vous : on alterne les univers, en privilégiant ceux que l’utilisateur regarde, sans les vidéos déjà vues.
function forYou() {
  const weight = Object.fromEntries(topics.map((t) => [t, 1]));
  for (const id of history.slice(0, 30)) { const v = byId.get(id); if (v) weight[v.th] += 1; }
  const queues = Object.fromEntries(topics.map((t) => [t, shuffle(videos.filter((v) => v.th === t && !history.includes(v.id)).sort(sorters.populaires).slice(0, 120))]));
  const out = [];
  const total = Object.values(weight).reduce((a, b) => a + b, 0);
  while (out.length < 240 && topics.some((t) => queues[t].length)) {
    let r = Math.random() * total;
    const t = topics.find((x) => (r -= weight[x]) < 0) ?? topics[0];
    const next = queues[t].shift() ?? topics.map((x) => queues[x].shift()).find(Boolean);
    if (next) out.push(next);
  }
  return out;
}

function render() {
  const page = activePage();
  const shownTopics = topics.filter((t) => videos.some((v) => v.th === t));
  if (topic && !shownTopics.includes(topic)) topic = "";
  const [title, description] = pages[page];
  const query = normalize(search.value.trim());
  dialog.dataset.page = page;
  find("#title").textContent = page === "feed" && topic ? topic : page === "feed" && query ? "Résultats" : title;
  find("#description").textContent = page === "feed" && topic ? blurbs[topic] : page === "feed" && query ? `Pour « ${search.value.trim()} »` : description;
  document.querySelectorAll("nav a").forEach((link) => {
    if (link.hash === `#${page}`) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  content.replaceChildren();
  content.dataset.page = page;
  themes.replaceChildren(...["", ...shownTopics].map((value) => {
    const item = button(value || "Tous les thèmes", () => selectTopic(value));
    item.dataset.theme = value || "Tous";
    item.setAttribute("aria-pressed", String(page === "feed" && topic === value));
    return item;
  }));

  if (page === "feed") {
    if (!topic && !query) { cards(forYou(), "Aucune vidéo disponible pour le moment."); return; }
    const words = query.split(/\s+/).filter(Boolean);
    const list = videos.filter((v) => (!topic || v.th === topic) &&
      words.every((w) => normalize(`${v.t} ${v.c} ${v.th}`).includes(w))).sort(sorters[sort]);
    toolbar(list.length);
    cards(list, "Aucune vidéo ne correspond à ta recherche.");
  } else if (page === "inspiration") {
    const options = document.createElement("div");
    options.className = "options";
    for (const value of shownTopics) {
      const list = videos.filter((v) => v.th === value);
      const tile = button(value, () => selectTopic(value), "tile");
      tile.dataset.theme = value;
      const channels = [...new Set(list.sort(sorters.populaires).map((v) => v.c))].slice(0, 3).join(", ");
      const small = document.createElement("small");
      small.textContent = `${list.length} vidéos · ${channels}`;
      tile.append(small);
      options.append(tile);
    }
    content.append(options);
  } else if (page === "suggestions") {
    const seen = history.filter(visible).map((id) => byId.get(id)).filter(Boolean);
    const channels = new Set(seen.slice(0, 20).map((v) => v.c));
    const liked = new Set(seen.slice(0, 20).map((v) => v.th));
    const pool = videos.filter((v) => !history.includes(v.id));
    const close = shuffle(pool.filter((v) => channels.has(v.c) || liked.has(v.th))).slice(0, 24);
    cards(close.length ? close : shuffle(pool).slice(0, 24), "Tu as tout vu ! Reviens bientôt.", false);
  } else if (page === "parents") {
    const box = document.createElement("div");
    box.className = "panel parents";
    box.innerHTML = `
      <h2>Ce que fait MIND</h2>
      <ul>
        <li>Chaque vidéo est choisie par l’équipe parmi des chaînes éducatives françaises reconnues (1 jour 1 question, C’est pas sorcier, Lumni, Jamy…).</li>
        <li>Les passages sponsorisés connus sont sautés automatiquement.</li>
        <li>Le lecteur utilise les boutons MIND, et à la fin d’une vidéo, MIND enchaîne sur une autre vidéo du catalogue au lieu des suggestions de YouTube.</li>
        <li>Aucun compte, aucune donnée personnelle : l’historique et la bibliothèque restent sur l’appareil.</li>
      </ul>
      <h2>Pourquoi un lien vers YouTube reste visible</h2>
      <p>Les vidéos sont lues avec le lecteur officiel de YouTube. Ses règles imposent que son logo et le titre de la vidéo restent affichés et cliquables : MIND n’a pas le droit de les masquer. Un clic dessus ouvre YouTube dans un nouvel onglet.</p>
      <h2>Les deux espaces</h2>
      <p><strong>MIND Junior</strong> (moins de 16 ans) ne montre que des vidéos de chaînes jeunesse : 1 jour 1 question, C’est pas sorcier, Jamy, Lumni, Maître Lucas… <strong>L’espace 16+</strong> ouvre tout le catalogue. Le jour de ses 16 ans, un profil Junior découvre peu à peu les vidéos 16+, pendant un an.</p>
      <p>L’âge est indiqué sur cet appareil et n’est envoyé nulle part. Il n’y a pas de vérification : c’est à vous de faire le premier réglage avec votre enfant.</p>
      <p><button class="secondary" type="button" id="reset-profile">Modifier la date de naissance</button></p>
      <h2>Ce que vous pouvez régler</h2>
      <ul>
        <li><strong>Compte supervisé Google (Family Link)</strong> : si votre enfant arrive sur YouTube, il y retrouve vos réglages de contrôle parental.</li>
        <li><strong>Mode restreint de YouTube</strong> : il filtre les contenus pour adultes sur YouTube, dans le navigateur de l’appareil.</li>
        <li><strong>Temps d’écran (iPhone, iPad, Mac)</strong> ou <strong>Family Link (Android)</strong> : vous pouvez limiter les sites accessibles. Si vous bloquez youtube.com, vérifiez ensuite qu’une vidéo se lance toujours dans MIND.</li>
      </ul>`;
    content.append(box);
    box.querySelector("#reset-profile").addEventListener("click", openWelcome);
  } else if (page === "creer") {
    createForm(content);
  } else {
    const ids = page === "bibliotheque" ? saved : history;
    cards(ids.filter(visible).map((id) => byId.get(id)).filter(Boolean), page === "bibliotheque" ?
      "Ta bibliothèque est vide. Utilise le bouton ＋ d’une vidéo pour l’enregistrer." :
      "Ton historique est vide. Ouvre une vidéo pour commencer.");
  }
}

/* ---------- Accueil : choix de l'espace ---------- */
const welcome = find("#welcome");
function openWelcome() {
  const form = find("#welcome-form");
  const year = find("#birth-year");
  const month = find("#birth-month");
  const choice = find("#welcome-choice");
  const error = find("#welcome-error");
  const now = new Date().getFullYear();
  if (!year.options.length) {
    year.append(new Option("Année", ""));
    for (let y = now; y >= now - 100; y--) year.append(new Option(String(y), String(y)));
    month.append(new Option("Mois", ""));
    ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"]
      .forEach((name, i) => month.append(new Option(name, String(i + 1))));
  }
  if (profile?.birth) { const [y, m] = profile.birth.split("-"); year.value = y; month.value = String(Number(m)); }
  choice.hidden = true;
  error.textContent = "";
  form.hidden = false;
  form.onsubmit = (event) => {
    event.preventDefault();
    if (!year.value || !month.value) { error.textContent = "Choisis ton mois et ton année de naissance."; return; }
    const birth = `${year.value}-${String(month.value).padStart(2, "0")}`;
    const months = ageInMonths(birth);
    if (months < 0) { error.textContent = "Cette date est dans le futur."; return; }
    if (months < ADULT_AGE * 12) {
      profile = { birth, space: "junior", grownUp: true };
      finishWelcome();
    } else {
      form.hidden = true;
      choice.hidden = false;
      find("#choose-junior").onclick = () => { profile = { birth, space: "junior", grownUp: false }; finishWelcome(); };
      find("#choose-plus").onclick = () => { profile = { birth, space: "plus", grownUp: false }; finishWelcome(); };
    }
  };
  if (!welcome.open) welcome.showModal();
}
function finishWelcome() {
  saveProfile();
  welcome.close();
  applySpace();
  shown = PAGE;
  render();
}
welcome.addEventListener("cancel", (event) => { if (!profile) event.preventDefault(); });
find("#space").addEventListener("click", () => {
  const info = spaceInfo();
  if (!info.canAdult) { location.hash = "parents"; return; }
  profile.space = info.space === "plus" ? "junior" : "plus";
  profile.grownUp = false;
  saveProfile();
  applySpace();
  shown = PAGE;
  render();
});

if (!profile) openWelcome();
if (location.hash === "#surprise") surprise(); else render();
