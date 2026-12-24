const TOTAL_SEC = 45;
const STORAGE_KEY = "toubissi_cafe_history_v1";
let timers = [];
let typeTimer = null;
let tickInterval = null;
let currentEp = "EP01";

function $(id) { return document.getElementById(id); }

function loadHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(raw) && raw.length ? raw : ["EP01"];
  } catch {
    return ["EP01"];
  }
}

function saveHistory(key) {
  const list = loadHistory();
  if (list[list.length - 1] !== key) {
    list.push(key);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(-6)));
    } catch {}
  }
  if ($("history-strip")) $("history-strip").textContent = `المسار: ${list.slice(-4).join(" → ")}`;
}

function clearAll() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  clearInterval(typeTimer);
  clearInterval(tickInterval);
}

function typeText(el, text, speed = 28) {
  if (!el) return;
  clearInterval(typeTimer);
  el.textContent = "";
  const chars = Array.from(text);
  let i = 0;
  typeTimer = setInterval(() => {
    el.textContent += chars[i] || "";
    i += 1;
    if (i >= chars.length) clearInterval(typeTimer);
  }, speed);
}

function setScene(name, parked = false) {
  $("call-scene")?.classList.toggle("active", name === "call");
  const drive = $("drive-scene");
  drive?.classList.toggle("active", name === "drive");
  drive?.classList.toggle("parked", Boolean(parked));
  $("cafe-scene")?.classList.toggle("active", name === "cafe");

  if ($("city-label")) {
    $("city-label").textContent = parked ? "حدا الطوموبيل • برا الكافي" : "طريق الرباط • كافي المركز";
  }
}

function triggerShock() {
  const reel = $("reel");
  const flash = $("shock-flash");
  const m = $("char-marouan");
  const outM = $("outside-marouan");

  reel?.classList.remove("shake");
  void reel?.offsetWidth;
  reel?.classList.add("shake");

  flash?.classList.add("show");
  m?.classList.add("shocked");
  outM?.classList.add("shocked");

  timers.push(setTimeout(() => {
    flash?.classList.remove("show");
  }, 350));
}

function setAction(action, who) {
  const m = $("char-marouan");
  const h = $("char-her");
  const b = $("char-brother");
  [m, h, b].forEach((el) => el?.classList.remove("run-away", "sit-talk", "speaking"));

  if (action === "run-away") m?.classList.add("run-away");
  if (action === "sit-talk") [m, h, b].forEach((el) => el?.classList.add("sit-talk"));

  if (who === "مروان") m?.classList.add("speaking");
  if (who === "سلمى") h?.classList.add("speaking");
  if (who === "ياسين") b?.classList.add("speaking");
}

function runEpisode(key = currentEp) {
  clearAll();
  currentEp = STORY_EPISODES[key] ? key : "EP01";
  const ep = STORY_EPISODES[currentEp];
  saveHistory(currentEp);

  if ($("scene-pill")) $("scene-pill").textContent = ep.pill;
  if ($("choices-title")) $("choices-title").textContent = ep.prompt;
  if ($("choice-a")) $("choice-a").textContent = ep.choices.A;
  if ($("choice-b")) $("choice-b").textContent = ep.choices.B;

  if ($("end-badge")) $("end-badge").textContent = ep.ending.badge;
  if ($("end-title")) $("end-title").textContent = ep.ending.title;
  if ($("end-sub")) $("end-sub").textContent = ep.ending.sub;
  if ($("end-q-title")) $("end-q-title").textContent = ep.prompt;
  if ($("end-opt-a")) $("end-opt-a").textContent = ep.choices.A;
  if ($("end-opt-b")) $("end-opt-b").textContent = ep.choices.B;

  const choicesBox = $("choices-box");
  choicesBox?.classList.remove("show");

  $("reel")?.classList.remove("tension-mode");
  $("end-card")?.classList.remove("show");
  $("alert-chip")?.classList.remove("show");
  $("block-badge")?.classList.remove("show");
  $("shock-flash")?.classList.remove("show");
  $("char-marouan")?.classList.remove("shocked");
  $("outside-marouan")?.classList.remove("shocked");

  const showAt = typeof ep.showChoicesAt === "number" ? ep.showChoicesAt : 30000;
  const voteTotalSec = Math.max(1, Math.round((TOTAL_SEC * 1000 - showAt) / 1000));
  if ($("vote-cd")) $("vote-cd").textContent = `${voteTotalSec}s`;
  if ($("timer")) $("timer").textContent = `00 / ${TOTAL_SEC}s`;
  if ($("progress")) $("progress").style.width = "0%";

  timers.push(setTimeout(() => {
    choicesBox?.classList.add("show");
  }, showAt));

  let shockedOnce = false;
  const start = Date.now();
  tickInterval = setInterval(() => {
    const elapsed = Math.floor((Date.now() - start) / 1000);
    const shown = Math.min(elapsed, TOTAL_SEC);
    if ($("timer")) $("timer").textContent = `${String(shown).padStart(2, "0")} / ${TOTAL_SEC}s`;
    if ($("progress")) $("progress").style.width = `${(shown / TOTAL_SEC) * 100}%`;

    const voteStartSec = Math.floor(showAt / 1000);
    const voteLeft = Math.max(0, voteTotalSec - Math.max(0, shown - voteStartSec));
    if ($("vote-cd")) $("vote-cd").textContent = `${voteLeft}s`;

    if (elapsed >= TOTAL_SEC) clearInterval(tickInterval);
  }, 250);

  ep.steps.forEach((st) => {
    timers.push(setTimeout(() => {
      setScene(st.scene, st.parked);
      setAction(st.action, st.who);
      $("alert-chip")?.classList.toggle("show", Boolean(st.alert));
      $("reel")?.classList.toggle("tension-mode", Boolean(st.alert));
      $("block-badge")?.classList.toggle("show", Boolean(st.block));

      if (st.alert && (st.scene === "cafe" || st.scene === "drive") && !shockedOnce) {
        shockedOnce = true;
        triggerShock();
      }

      if ($("speaker-tag")) $("speaker-tag").textContent = st.who;
      if ($("step-label")) $("step-label").textContent = st.label;
      typeText($("bubble"), st.text);
    }, st.at));
  });

  timers.push(setTimeout(() => {
    $("end-card")?.classList.add("show");
  }, 41000));
}

window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const savedLast = loadHistory().slice(-1)[0];
  const initial = (params.get("ep") || savedLast || "EP01").toUpperCase();

  document.querySelectorAll(".ep-btn").forEach((btn) => {
    const active = btn.dataset.ep === (STORY_EPISODES[initial] ? initial : "EP01");
    btn.classList.toggle("active", active);
    btn.addEventListener("click", () => {
      document.querySelectorAll(".ep-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const next = btn.dataset.ep;
      history.replaceState(null, "", `?ep=${next}`);
      runEpisode(next);
    });
  });

  runEpisode(initial);
  $("replay")?.addEventListener("click", () => runEpisode(currentEp));
  $("hide-ui")?.addEventListener("click", () => $("controls")?.classList.add("hidden"));
});
