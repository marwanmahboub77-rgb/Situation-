const TOTAL_SEC = 45;
const VOTE_START_SEC = 30;
let timers = [];
let typeTimer = null;
let tickInterval = null;
let currentEp = "EP01";

function $(id) { return document.getElementById(id); }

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

function setScene(name) {
  $("call-scene")?.classList.toggle("active", name === "call");
  $("drive-scene")?.classList.toggle("active", name === "drive");
  $("cafe-scene")?.classList.toggle("active", name === "cafe");
}

function triggerShock() {
  const reel = $("reel");
  const flash = $("shock-flash");
  const m = $("char-marouan");

  reel?.classList.remove("shake");
  void reel?.offsetWidth;
  reel?.classList.add("shake");

  flash?.classList.add("show");
  m?.classList.add("shocked");

  timers.push(setTimeout(() => {
    flash?.classList.remove("show");
  }, 350));
}

function setAction(action, who) {
  const m = $("char-marouan");
  m?.classList.remove("run-away", "sit-talk", "speaking");
  if (action === "run-away") m?.classList.add("run-away");
  if (action === "sit-talk") m?.classList.add("sit-talk");
  if (who === "مروان") m?.classList.add("speaking");
}

function runEpisode(key = currentEp) {
  clearAll();
  currentEp = STORY_EPISODES[key] ? key : "EP01";
  const ep = STORY_EPISODES[currentEp];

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

  $("end-card")?.classList.remove("show");
  $("alert-chip")?.classList.remove("show");
  $("block-badge")?.classList.remove("show");
  $("shock-flash")?.classList.remove("show");
  $("char-marouan")?.classList.remove("shocked");
  if ($("vote-cd")) $("vote-cd").textContent = "15s";
  if ($("timer")) $("timer").textContent = `00 / ${TOTAL_SEC}s`;
  if ($("progress")) $("progress").style.width = "0%";

  const showAt = typeof ep.showChoicesAt === "number" ? ep.showChoicesAt : 30000;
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

    const voteLeft = Math.max(0, 15 - Math.max(0, shown - VOTE_START_SEC));
    if ($("vote-cd")) $("vote-cd").textContent = `${voteLeft}s`;

    if (elapsed >= TOTAL_SEC) clearInterval(tickInterval);
  }, 250);

  ep.steps.forEach((st) => {
    timers.push(setTimeout(() => {
      setScene(st.scene);
      setAction(st.action, st.who);
      $("alert-chip")?.classList.toggle("show", Boolean(st.alert));
      $("block-badge")?.classList.toggle("show", Boolean(st.block));

      if (st.alert && st.scene === "cafe" && !shockedOnce) {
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
  const initial = (params.get("ep") || "EP01").toUpperCase();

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
