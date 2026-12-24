"use strict";
// Création d'un brouillon de cours : 3 scènes (texte + voix IA) montées en vidéo dans le navigateur.
// Le brouillon reste privé : il n'entre jamais dans le catalogue.
async function mindRequest(route, data) {
  const res = await fetch("/api/" + route, {
    method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(data)
  });
  if (!res.headers.get("content-type")?.includes("application/json")) {
    throw new Error("Ouvre MIND depuis son serveur local pour utiliser le service IA.");
  }
  const result = await res.json();
  if (!res.ok || result.error) throw new Error(result.error || "Service indisponible.");
  return result;
}

function lines(ctx, text, y, width, spacing) {
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? line + " " + word : word;
    if (line && ctx.measureText(next).width > width) {
      ctx.fillText(line, 54, y, width);
      y += spacing;
      line = word;
    } else line = next;
  }
  ctx.fillText(line, 54, y, width);
}

async function recordLesson(scenes, audio) {
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext("2d");
  const voice = audio.createMediaStreamDestination();
  const stream = canvas.captureStream(12);
  stream.addTrack(voice.stream.getAudioTracks()[0]);
  const recorder = new MediaRecorder(stream);
  const chunks = [];
  recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  const stopped = new Promise(resolve => recorder.onstop = resolve);
  try {
    const buffers = await Promise.all(scenes.map(scene =>
      audio.decodeAudioData(Uint8Array.from(atob(scene.audio), c => c.charCodeAt(0)).buffer)));
    recorder.start();
    for (const [index, scene] of scenes.entries()) {
      ctx.fillStyle = "#151126";
      ctx.fillRect(0, 0, 960, 540);
      ctx.fillStyle = "#c5afff";
      ctx.font = "24px sans-serif";
      ctx.fillText("MIND   /   " + (index + 1), 54, 66);
      ctx.fillStyle = "white";
      ctx.font = "bold 42px sans-serif";
      lines(ctx, scene.title, 155, 852, 48);
      ctx.font = "30px sans-serif";
      lines(ctx, scene.caption, 330, 852, 41);
      const node = audio.createBufferSource();
      node.buffer = buffers[index];
      node.connect(voice);
      const ended = new Promise(resolve => node.onended = resolve);
      node.start();
      await ended;
    }
    recorder.stop();
    await stopped;
    return new Blob(chunks, {type: recorder.mimeType});
  } finally {
    if (recorder.state !== "inactive") recorder.stop();
    stream.getTracks().forEach(track => track.stop());
  }
}

async function generateLesson(form, text) {
  const status = form.querySelector("[role=status]");
  const submit = form.querySelector("button");
  if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
    status.textContent = "Ce navigateur ne prend pas en charge la création vidéo.";
    return;
  }
  submit.disabled = true;
  let audio;
  try {
    audio = new AudioContext();
    await audio.resume();
    status.textContent = "Création du scénario et de la voix de synthèse…";
    const {scenes} = await mindRequest("create", {text});
    status.textContent = "Montage de la vidéo en cours. Garde cet onglet ouvert.";
    const blob = await recordLesson(scenes, audio);
    const url = URL.createObjectURL(blob);
    const preview = document.createElement("video");
    preview.controls = true;
    preview.src = url;
    const download = document.createElement("a");
    download.href = url;
    download.download = "cours-mind." + (blob.type.includes("mp4") ? "mp4" : "webm");
    download.textContent = "Télécharger la vidéo";
    form.append(preview, download);
    status.textContent = "Brouillon privé avec voix de synthèse. Vérifie le cours avant de le partager.";
  } catch (err) {
    status.textContent = err.message;
  } finally {
    if (audio) await audio.close();
    submit.disabled = false;
  }
}

function createForm(content) {
  const form = document.createElement("form");
  form.className = "panel";
  form.innerHTML = `<label for="prompt">Sujet du cours</label>
    <textarea id="prompt" required maxlength="1500" rows="6" placeholder="Par exemple, comment les rêves se forment-ils ?"></textarea>
    <button class="primary" type="submit">Générer mon brouillon vidéo</button><p role="status"></p>`;
  const prompt = form.querySelector("#prompt");
  try { prompt.value = JSON.parse(localStorage.getItem("mind-request")) ?? ""; } catch { /* stockage indisponible */ }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = prompt.value.trim();
    if (!text) return;
    try { localStorage.setItem("mind-request", JSON.stringify(text)); } catch { /* stockage indisponible */ }
    await generateLesson(form, text);
  });
  content.append(form);
}
