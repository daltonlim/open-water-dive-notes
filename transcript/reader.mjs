import { open } from "./vault.mjs";

const byId = (id) => document.getElementById(id);
const gate = byId("gate");
const form = byId("unlock-form");
const password = byId("transcript-password");
const unlock = byId("unlock");
const status = byId("unlock-status");
const reader = byId("reader");
const intro = byId("transcript-intro");
const lessonJump = byId("lesson-jump");
const lessons = byId("lessons");
let attempt = 0;

function renderTranscript(markdown) {
  const [preamble, ...sections] = markdown.split(/^## /m);
  if (!sections.length) throw new Error("Missing transcript lessons");
  intro.textContent = preamble.split("\n").slice(1).join(" ").trim();
  const cards = document.createDocumentFragment();
  const options = document.createDocumentFragment();
  const placeholder = new Option("Choose a lesson…", "", true, true);
  placeholder.disabled = true;
  options.append(placeholder);

  for (const [index, section] of sections.entries()) {
    const [title, ...lines] = section.trim().split("\n");
    const card = document.createElement("section");
    card.className = "topic transcript-lesson";
    const heading = document.createElement("h2");
    heading.id = `lesson-${index + 1}`;
    heading.tabIndex = -1;
    heading.textContent = title;
    card.setAttribute("aria-labelledby", heading.id);
    card.append(heading);
    options.append(new Option(title, heading.id));

    for (const line of lines) {
      if (!line.trim()) continue;
      const paragraph = document.createElement("p");
      const segment = line.match(/^\*\*(\d+:\d{2})\*\* (.+)$/);
      if (segment) {
        const time = document.createElement("time");
        const [minutes, seconds] = segment[1].split(":").map(Number);
        time.dateTime = `PT${minutes}M${seconds}S`;
        time.textContent = segment[1];
        paragraph.append(time, ` ${segment[2]}`);
      } else {
        paragraph.textContent = line;
      }
      card.append(paragraph);
    }
    cards.append(card);
  }
  lessons.replaceChildren(cards);
  lessonJump.replaceChildren(options);
}

function lockTranscript() {
  attempt++;
  reader.hidden = true;
  lessons.replaceChildren();
  lessonJump.replaceChildren();
  intro.textContent = "";
  password.value = "";
  unlock.disabled = false;
  password.disabled = false;
  status.textContent = "";
  gate.hidden = false;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const current = ++attempt;
  const secret = password.value;
  password.value = "";
  password.disabled = true;
  unlock.disabled = true;
  status.textContent = "Unlocking…";

  try {
    const response = await fetch(new URL("transcript.enc", import.meta.url), { cache: "no-store" });
    if (!response.ok) throw new Error("Transcript download failed");
    const archive = new Uint8Array(await response.arrayBuffer());
    const plaintext = await open(archive, secret);
    if (attempt !== current) return;
    renderTranscript(new TextDecoder("utf-8", { fatal: true }).decode(plaintext));
    status.textContent = "";
    gate.hidden = true;
    reader.hidden = false;
    byId("reader-title").focus();
  } catch (error) {
    if (attempt !== current) return;
    status.textContent = error.name === "OperationError"
      ? "Couldn’t unlock the transcripts. Check the password and try again."
      : "Couldn’t load the transcript archive. Try again in a moment.";
    password.disabled = false;
    unlock.disabled = false;
    password.focus();
  }
});

lessonJump.addEventListener("change", () => {
  byId(lessonJump.value)?.focus();
});
byId("lock").addEventListener("click", () => {
  lockTranscript();
  password.focus();
});
window.addEventListener("pagehide", lockTranscript);

if (globalThis.crypto?.subtle) {
  form.hidden = false;
} else {
  status.textContent = "Open this page over HTTPS to unlock the transcripts.";
}
