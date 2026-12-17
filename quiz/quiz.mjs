const questions = [
  {
    prompt: "What should you do if your health changes after completing the dive medical questionnaire?",
    options: ["Wait until your certification expires", "Update the questionnaire and seek clearance if required", "Tell only your buddy", "Rely on how you feel once underwater"],
    answer: 1,
    explanation: "Report changes before entering the water. Completing the original questionnaire does not cover new symptoms or conditions.",
    topic: "getting-ready",
  },
  {
    prompt: "What happens to gas in a BCD as you ascend?",
    options: ["It expands as pressure falls", "It compresses as pressure falls", "Its volume stays constant", "It gets denser at the same volume"],
    answer: 0,
    explanation: "Gas expands as ambient pressure falls. Vent expanding BCD gas as needed to control the ascent.",
    topic: "diving-physics",
  },
  {
    prompt: "With the same suit and cylinder, where will you tend to be more buoyant?",
    options: ["In freshwater", "Equally buoyant in fresh and salt water", "Water salinity doesn't matter unless you're already floating", "In saltwater"],
    answer: 3,
    explanation: "Saltwater is denser and provides more upward force for the same displaced volume. Recheck weighting when changing environments.",
    topic: "diving-physics",
  },
  {
    prompt: "What should you do if your ears hurt and won’t equalise on descent?",
    options: ["Keep descending slowly", "Equalise more forcefully while descending", "Stop descending and abort if you can’t equalise comfortably", "Wait until the planned depth to equalise"],
    answer: 2,
    explanation: "Never descend through ear or sinus pain. Equalise gently and early, and end the dive if you cannot equalise comfortably.",
    topic: "pressure-medicine",
  },
  {
    prompt: "A diver develops concerning symptoms after surfacing. What should the buddy team do first?",
    options: ["Wait until everyone agrees on a diagnosis", "Activate the emergency plan and get prompt medical help", "Wait to see if the symptoms go away", "Assume it’s safe if the computer stayed within limits"],
    answer: 1,
    explanation: "Symptoms of decompression illness can overlap. Don't delay getting professional help while deciding what caused them.",
    topic: "pressure-medicine",
  },
  {
    prompt: "Which instrument directly shows the gas pressure remaining in your cylinder?",
    options: ["The depth gauge", "The compass", "The BCD inflator", "The submersible pressure gauge (SPG)"],
    answer: 3,
    explanation: "The SPG shows cylinder pressure. Depth, elapsed time, and an estimated no-decompression limit answer different questions.",
    topic: "equipment",
  },
  {
    prompt: "Why should each diver use their own dive computer on repetitive dives?",
    options: ["It estimates nitrogen loading from the dive profile it recorded", "It resets nitrogen loading every time the diver surfaces", "It measures the diver’s blood nitrogen directly", "It uses only the first depth reached on the latest dive"],
    answer: 0,
    explanation: "The computer models nitrogen loading from the depth and time it recorded across dives. Another diver’s computer may reflect a different exposure.",
    topic: "equipment",
  },
  {
    prompt: "What should you do if surf and current make the planned shore exit unsafe?",
    options: ["Keep the original plan if the water is clear", "Assume conditions will settle by the exit", "Use a viable alternate exit plan or call off the dive", "Follow another team without checking its plan"],
    answer: 2,
    explanation: "Assess entry and exit conditions before getting in. Know your alternate exit and call off the dive if conditions exceed your plan or experience.",
    topic: "environment",
  },
  {
    prompt: "Can you rule out carbon monoxide in breathing gas by smell alone?",
    options: ["Yes, if the cylinder has been filled recently", "No, carbon monoxide can be present without an obvious smell", "Yes, if the gas pressure is normal", "Yes, if the cylinder passes its visual inspection"],
    answer: 1,
    explanation: "Carbon monoxide is odourless. Pressure, cylinder condition, and smell aren't reliable tests for it.",
    topic: "emergency-readiness",
  },
  {
    prompt: "When should you and your buddy agree on a gas reserve and turnaround pressure?",
    options: ["When the first gauge reaches its red zone", "After reaching the deepest point", "Only on dives with a strong current", "Before entering the water"],
    answer: 3,
    explanation: "Agree on limits before the dive, monitor both divers’ actual gas use, and communicate early if either diver reaches a limit.",
    topic: "buddy-planning",
  },
  {
    prompt: "You and your buddy have different no-decompression limits for the same dive. Which should guide the team?",
    options: ["The more conservative limit", "The longer limit", "The average of both limits", "The limit shown by whoever is leading"],
    answer: 0,
    explanation: "Plan for the more limiting diver and leave time for a controlled ascent. A safety stop doesn’t undo exceeding a limit.",
    topic: "buddy-planning",
  },
  {
    prompt: "What does the course’s watermanship assessment check?",
    options: ["Whether you can adjust buoyancy with a BCD", "Whether you can quote the dive tables from memory", "Whether you can sustain a swim and stay afloat without scuba equipment", "Whether you can swim to the maximum certification depth"],
    answer: 2,
    explanation: "The assessment checks basic swimming and floating ability before scuba skills, including an unaided survival swim or float and a distance swim.",
    topic: "watermanship",
  },
];

const byId = (id) => document.getElementById(id);
const quiz = byId("quiz");
const form = byId("question-form");
const fieldset = byId("question-fieldset");
const prompt = byId("prompt");
const options = byId("options");
const progress = byId("progress");
const check = byId("check");
const feedback = byId("feedback");
const next = byId("next");
const result = byId("result");
const retry = byId("retry");
let round = questions;
let position = 0;
let missed = [];

function showQuestion(moveFocus = true) {
  const question = round[position];
  prompt.textContent = question.prompt;
  byId("progress-label").textContent = `Question ${position + 1} of ${round.length}`;
  progress.max = round.length;
  progress.value = position;
  options.replaceChildren(...question.options.map((text, index) => {
    const label = document.createElement("label");
    label.className = "quiz-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = index;
    input.required = true;
    const option = document.createElement("span");
    option.textContent = text;
    label.append(input, option);
    return label;
  }));
  fieldset.disabled = false;
  check.hidden = false;
  feedback.hidden = true;
  next.hidden = true;
  result.hidden = true;
  quiz.hidden = false;
  if (moveFocus) prompt.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = form.querySelector('input[name="answer"]:checked');
  if (!selected || fieldset.disabled) return;
  const question = round[position];
  const correct = Number(selected.value) === question.answer;
  if (!correct) missed.push(question);

  fieldset.disabled = true;
  check.hidden = true;
  progress.value = position + 1;
  feedback.dataset.correct = String(correct);
  byId("verdict").textContent = correct ? "Correct." : `Correct answer: ${question.options[question.answer]}`;
  byId("explanation").textContent = question.explanation;
  byId("review-link").href = `../#${question.topic}`;
  next.textContent = position + 1 === round.length ? "See results" : "Next question";
  feedback.hidden = false;
  next.hidden = false;
  feedback.focus();
});

next.addEventListener("click", () => {
  position++;
  if (position < round.length) {
    showQuestion();
    return;
  }
  byId("score").textContent = `You got ${round.length - missed.length} out of ${round.length} correct.`;
  retry.hidden = missed.length === 0;
  quiz.hidden = true;
  result.hidden = false;
  byId("result-title").focus();
});

function startRound(items) {
  round = items;
  position = 0;
  missed = [];
  showQuestion();
}

retry.addEventListener("click", () => startRound(missed));
byId("restart").addEventListener("click", () => startRound(questions));
showQuestion(false);
