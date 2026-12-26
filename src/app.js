import { readParams } from "./params.js";
import { STRINGS, fmt } from "./strings.js";
import { createSky } from "./scene.js";

const BELLS = 12;
const BELL_INTERVAL_MS = 800;
const AFTER_STRIKE_MS = 1200;

const $ = (id) => document.getElementById(id);
const params = readParams(location.search);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sky = createSky($("sky"), { reducedMotion });

function renderStrings() {
  document.title = STRINGS.title;
  $("intro-text").textContent = STRINGS.intro;
  $("open").textContent = STRINGS.open;
  $("strike").textContent = STRINGS.strike;
  $("greeting-title").textContent = STRINGS.greeting;
  $("wish-label").textContent = STRINGS.wish;
  $("share").textContent = STRINGS.share;
  $("again").textContent = STRINGS.again;
  $("footer").textContent = STRINGS.footer;
}

function show(id) {
  for (const screen of document.querySelectorAll(".screen")) {
    screen.classList.toggle("active", screen.id === id);
  }
}

let strikeTimer = null;
let afterTimer = null;

function strike() {
  clearTimeout(afterTimer);
  clearInterval(strikeTimer);
  show("scene");
  const ticks = $("ticks");
  ticks.textContent = "";
  let bell = 0;
  strikeTimer = setInterval(() => {
    bell += 1;
    ticks.textContent += "✦";
    $("strike").setAttribute("aria-label", fmt(STRINGS.countdown, { n: bell }));
    sky.launch();
    if (bell >= BELLS) {
      clearInterval(strikeTimer);
      afterTimer = setTimeout(greet, AFTER_STRIKE_MS);
    }
  }, BELL_INTERVAL_MS);
}

function greet() {
  show("greeting");
  const from = $("greeting-from");
  if (params.name) {
    from.textContent = fmt(STRINGS.greetingFrom, { name: params.name });
    from.hidden = false;
  } else {
    from.textContent = "";
    from.hidden = true;
  }
  const wish = $("greeting-wish");
  if (params.message) {
    wish.textContent = params.message;
    wish.hidden = false;
    $("wish-label").hidden = false;
  } else {
    wish.textContent = "";
    wish.hidden = true;
    $("wish-label").hidden = true;
  }
  for (let i = 0; i < 3; i++) sky.launch();
}

async function share() {
  const url = location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: STRINGS.shareTitle, text: STRINGS.shareText, url });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    $("toast").textContent = STRINGS.copied;
  } catch {
    $("toast").textContent = url;
  }
}

renderStrings();
$("open").addEventListener("click", strike);
$("again").addEventListener("click", strike);
$("share").addEventListener("click", share);
document.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) return;
  sky.launch(event.clientX, event.clientY);
});
