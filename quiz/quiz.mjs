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
  {
    prompt: "What is the dive medical questionnaire used for?",
    options: ["To identify when a diver may need medical clearance", "To assign a diver’s maximum operating depth", "To estimate gas use at the planned depth", "To choose which exposure suit a diver should wear"],
    answer: 0,
    explanation: "The questionnaire screens for health considerations that may need assessment or clearance before diving.",
    topic: "getting-ready",
  },
  {
    prompt: "The pool session went well. Does Pool Diver certification alone qualify you to make an open-water dive?",
    options: ["Yes, if the water is calm", "Yes, with a certified buddy", "No, Pool Diver is a confined-water qualification", "Yes, as long as you stay shallow"],
    answer: 2,
    explanation: "The course distinguishes confined-water training from open-water qualifications, which require additional supervised experience.",
    topic: "getting-ready",
  },
  {
    prompt: "You keep kicking just to avoid sinking. How can that affect your gas use?",
    options: ["It reduces gas use by keeping you horizontal", "It has no effect as long as depth is constant", "It only affects gas use on descent", "It raises effort and can increase gas consumption"],
    answer: 3,
    explanation: "Fighting your buoyancy takes work. Neutral buoyancy and efficient movement reduce unnecessary effort.",
    topic: "getting-ready",
  },
  {
    prompt: "What should you do when a dive site is significantly more challenging than where you trained?",
    options: ["Rely on your certification depth as the only limit", "Choose conditions within your training and experience, or get appropriate training", "Go ahead if another buddy team is entering", "Use a larger cylinder to make up for unfamiliar conditions"],
    answer: 1,
    explanation: "A depth limit isn’t a guarantee that you’re ready for a site. Consider conditions, experience, and what your training actually covered.",
    topic: "getting-ready",
  },
  {
    prompt: "A fixed-volume breath uses more cylinder gas deeper down. Why?",
    options: ["The second stage reduces the oxygen percentage at depth", "The cylinder holds less gas whenever the diver descends", "The regulator supplies gas at the higher ambient pressure", "Higher pressure makes each breath contain fewer gas molecules"],
    answer: 2,
    explanation: "The regulator delivers gas at ambient pressure. At higher pressure, the same lung volume contains more gas molecules.",
    topic: "diving-physics",
  },
  {
    prompt: "Where does the same change in depth produce the largest proportional change in ambient pressure?",
    options: ["Near the surface", "At the deepest part of the dive", "Halfway between the surface and maximum depth", "The proportional change is identical at all depths"],
    answer: 0,
    explanation: "An equal change in depth adds or removes roughly the same absolute pressure, but that is a larger fraction of the starting pressure near the surface.",
    topic: "diving-physics",
  },
  {
    prompt: "How does a neoprene wetsuit typically change as you descend?",
    options: ["It expands and adds buoyancy", "It becomes more buoyant because the water is denser", "Its buoyancy stays fixed once it is wet", "It compresses and loses some buoyancy"],
    answer: 3,
    explanation: "Pressure compresses the gas cells in neoprene. The suit displaces less water and provides less buoyancy at depth.",
    topic: "diving-physics",
  },
  {
    prompt: "How does a cylinder’s buoyancy tend to change as you breathe its gas?",
    options: ["It becomes less buoyant because its internal pressure falls", "It becomes more buoyant as it loses gas mass", "It stays the same because its outside dimensions are fixed", "It becomes more buoyant only if the cylinder is steel"],
    answer: 1,
    explanation: "The external volume is essentially unchanged, but the cylinder and its remaining gas weigh less. Allow for that change when checking weighting.",
    topic: "diving-physics",
  },
  {
    prompt: "How can a conventional dive mask affect how objects look underwater?",
    options: ["They can appear larger and closer", "They generally appear smaller and farther away", "Their apparent size changes but their apparent distance never does", "The mask keeps distant objects looking exactly as they do in air"],
    answer: 0,
    explanation: "Light bends at the water, mask, and air interfaces. Apparent size and distance through a mask can differ from what you expect on land.",
    topic: "diving-physics",
  },
  {
    prompt: "You hear a boat underwater. What can you reliably conclude from the sound alone?",
    options: ["Which side the boat will pass on", "Whether the boat is exactly overhead", "That you heard a boat, but not reliably where it is", "How far away the boat is"],
    answer: 2,
    explanation: "Sound travels faster in water than in air, making direction harder to judge. Don't rely on hearing alone to locate a boat.",
    topic: "diving-physics",
  },
  {
    prompt: "What causes the bubbles associated with decompression sickness (DCS)?",
    options: ["The regulator delivering gas below ambient pressure", "Cold water forming bubbles inside the BCD", "Carbon monoxide reacting with oxygen in the cylinder", "Dissolved inert gas coming out of solution in the body"],
    answer: 3,
    explanation: "As pressure falls, inert gas absorbed during the dive can come out of solution and form bubbles. Symptoms can appear after a delay.",
    topic: "pressure-medicine",
  },
  {
    prompt: "Which mechanism can lead to arterial gas embolism (AGE) during a scuba ascent?",
    options: ["A small gas bubble in a mask trapping water", "Expanding gas injuring the lungs and entering the arterial circulation", "Nitrogen narcosis affecting coordination at depth", "An ear that cannot equalise on descent"],
    answer: 1,
    explanation: "Lung overexpansion can allow gas to enter the arterial circulation. Breathe continuously while on scuba and follow the ascent procedures you were taught.",
    topic: "pressure-medicine",
  },
  {
    prompt: "After a suspected decompression illness, symptoms improve with emergency oxygen. What does that mean?",
    options: ["The diver still needs prompt medical evaluation", "The diver can return to diving when the symptoms disappear", "The diagnosis is definitely DCS rather than AGE", "The emergency plan is no longer needed"],
    answer: 0,
    explanation: "Improvement with oxygen doesn't settle the diagnosis or eliminate the need for professional assessment.",
    topic: "pressure-medicine",
  },
  {
    prompt: "A diver becomes unusually confused or overconfident at depth. Which effect can impair judgment there and ease at a shallower depth?",
    options: ["Decompression sickness", "Mask squeeze", "Nitrogen narcosis", "Hyperthermia"],
    answer: 2,
    explanation: "Nitrogen narcosis can affect judgment and coordination at depth. Its effects generally ease at a shallower depth.",
    topic: "pressure-medicine",
  },
  {
    prompt: "Which change directly increases the risk of oxygen toxicity, all else being equal?",
    options: ["A higher cylinder fill pressure at the same depth and mix", "A longer surface interval breathing normal air", "A faster swim using the same breathing mix at the same depth", "Breathing a gas with higher oxygen partial pressure"],
    answer: 3,
    explanation: "Oxygen risk depends on partial pressure and exposure time. At the same gas mixture, oxygen partial pressure rises with ambient pressure.",
    topic: "pressure-medicine",
  },
  {
    prompt: "Why is hyperventilating before a breath-hold dangerous?",
    options: ["It prevents carbon dioxide from leaving the body", "It delays the urge to breathe without preventing oxygen from falling", "It fixes the oxygen level until the diver surfaces", "It causes nitrogen bubbles before the breath-hold begins"],
    answer: 1,
    explanation: "Hyperventilation lowers carbon dioxide and can delay the urge to breathe. Oxygen can still fall low enough to cause loss of consciousness without warning.",
    topic: "pressure-medicine",
  },
  {
    prompt: "What job does the first stage of a scuba regulator do?",
    options: ["It reduces high cylinder pressure to an intermediate pressure", "It releases gas from the BCD automatically", "It delivers the final breath directly to the diver", "It monitors the oxygen fraction in the cylinder"],
    answer: 0,
    explanation: "The first stage reduces cylinder pressure. The second stage supplies the diver with breathing gas at ambient pressure.",
    topic: "equipment",
  },
  {
    prompt: "What should you verify about your buddy’s alternate second stage before entering?",
    options: ["That it has the same brand as yours", "That its hose is the same length as the primary hose", "That you know where it is and can access it", "That it’s tucked away where it cannot be reached accidentally"],
    answer: 2,
    explanation: "Know how to locate and access your buddy’s alternate gas source, and include it in the checks you practised in training.",
    topic: "equipment",
  },
  {
    prompt: "Which BCD fit check best reflects how you’ll actually dive?",
    options: ["Check it over your dive suit and make sure you can reach the controls and releases", "Check it without a suit and assume the straps will compensate", "Choose the smallest size so the air bladder cannot move", "Look at its lift rating and skip checking the controls"],
    answer: 0,
    explanation: "A BCD must fit your actual layers and setup. Check that you can comfortably reach the inflator, dump valves, and weight releases.",
    topic: "equipment",
  },
  {
    prompt: "Why does a dive table ask about the surface interval before a repeat dive?",
    options: ["To estimate how much gas is left in the cylinder", "To adjust for changes in tide at the dive site", "To convert the next dive’s depth from metres to feet", "To account for residual inert gas from the previous dive"],
    answer: 3,
    explanation: "Some inert gas remains after surfacing. The surface interval affects how much the table accounts for on a repeat dive.",
    topic: "equipment",
  },
  {
    prompt: "Which is the best approach to servicing your scuba equipment?",
    options: ["Service it only when something feels wrong", "Follow manufacturer service guidance and rinse it after use", "Replace rinsing with an annual inspection", "Use the same service interval for every product"],
    answer: 1,
    explanation: "Regular post-dive care and servicing are separate tasks. Follow the manufacturer's guidance for each piece of equipment.",
    topic: "equipment",
  },
  {
    prompt: "Which logbook entry is most useful for repeating a weighting setup?",
    options: ["The deepest point on the dive, by itself", "The time of day and the name of the boat", "The actual weight carried, plus suit, cylinder, and water conditions", "Your buddy’s gas use and dive computer model"],
    answer: 2,
    explanation: "A weight number is most useful alongside the equipment and environment that made it work.",
    topic: "equipment",
  },
  {
    prompt: "What is a thermocline?",
    options: ["A layer where water temperature changes noticeably over a short depth range", "A layer defined by a rapid change in salinity", "The depth where a current reverses with the tide", "A band of sediment that always blocks visibility"],
    answer: 0,
    explanation: "You can encounter noticeably colder water below a thermocline, even when the surface feels warm.",
    topic: "environment",
  },
  {
    prompt: "What should you consider when wearing a thick wetsuit while waiting to enter on a hot day?",
    options: ["It protects equally well against air and water heat", "Overheating on land is possible even if the water is cold", "Heat stress only starts after the dive", "The deeper planned depth determines the heat risk on land"],
    answer: 1,
    explanation: "A suit that prevents heat loss in cold water may trap too much heat on land. Plan for both environments.",
    topic: "environment",
  },
  {
    prompt: "Which habit best helps you avoid damaging a reef while passing over it?",
    options: ["Use a rock for stability while adjusting your gear", "Swim close enough to brace against it in a current", "Clear the reef with your torso and let dangling gear follow", "Maintain trim and buoyancy so fins and gear stay clear"],
    answer: 3,
    explanation: "Controlled buoyancy and streamlined gear let you observe marine life without touching it or disturbing the bottom.",
    topic: "environment",
  },
  {
    prompt: "Visibility was good at a site yesterday. What should you do before relying on that report?",
    options: ["Assume it’s still accurate at the same time of day", "Use water temperature as the sole indicator", "Check today’s tide, swell, weather, and local conditions", "Plan a deeper dive so the visibility report matters less"],
    answer: 2,
    explanation: "Runoff, tides, wind, and swell can change conditions quickly. Use a current local assessment rather than assuming yesterday’s report still holds.",
    topic: "environment",
  },
  {
    prompt: "What can contribute to excess carbon dioxide during a dive?",
    options: ["Hard exertion combined with skip-breathing", "Breathing normally during a rest", "Using a well-fitting mask", "A longer surface interval between dives"],
    answer: 0,
    explanation: "Working hard produces more carbon dioxide, and restricting ventilation by skip-breathing can make it harder to clear.",
    topic: "emergency-readiness",
  },
  {
    prompt: "A diver suddenly becomes short of breath and starts coughing while immersed. Which condition can present that way?",
    options: ["Mask squeeze", "Nitrogen narcosis", "Ear barotrauma", "Immersion pulmonary oedema (IPO)"],
    answer: 3,
    explanation: "IPO is one possible cause of sudden breathlessness or coughing in the water. Treat significant breathing difficulty as urgent and get professional help.",
    topic: "emergency-readiness",
  },
  {
    prompt: "What should you do if a new medication could affect alertness or fitness to dive?",
    options: ["Dive only if the planned depth is shallow", "Check with a dive-medicine clinician before diving", "Skip a dose so it won’t affect the dive", "Ask a buddy to monitor you and keep the original plan"],
    answer: 1,
    explanation: "Medication and underlying health conditions can both affect fitness. Seek appropriate advice rather than self-adjusting treatment or diving impaired.",
    topic: "emergency-readiness",
  },
  {
    prompt: "What should the team know about emergency response before entering the water?",
    options: ["Only the location of the first-aid kit", "Only who leads the dive", "Who calls for help, where supplies are, and how evacuation would work", "Only the planned dive duration"],
    answer: 2,
    explanation: "An emergency plan identifies communication, available equipment, responsibilities, and evacuation options before there is time pressure.",
    topic: "emergency-readiness",
  },
  {
    prompt: "What does surface air consumption (SAC) give you for dive planning?",
    options: ["A baseline for estimating gas use at the planned depth", "A guarantee of your gas use on the next dive", "The cylinder pressure that triggers the turnaround", "The nitrogen loading left after your surface interval"],
    answer: 0,
    explanation: "SAC gives a surface-equivalent baseline. Depth and workload affect what you’ll actually use on the dive.",
    topic: "buddy-planning",
  },
  {
    prompt: "One buddy is using gas faster than the plan assumed. What’s the right response?",
    options: ["Continue until both divers reach their original turnaround pressure", "Wait for the dive computer to issue an alert", "Use the other diver’s pressure to estimate how much the team has left", "Tell the other buddy early and revise or end the dive conservatively"],
    answer: 3,
    explanation: "Check each diver’s actual gas, communicate changes promptly, and use the more limiting diver's situation to guide the team.",
    topic: "buddy-planning",
  },
  {
    prompt: "Who can call off a dive if they no longer feel comfortable with it?",
    options: ["Only the more experienced buddy", "Either buddy", "Only the person with the lower cylinder pressure", "Only the diver assigned to navigate"],
    answer: 1,
    explanation: "Either diver can end a dive. Make sure both buddies understand and will respect that decision before getting in.",
    topic: "buddy-planning",
  },
  {
    prompt: "What is the best way to prepare for possible separation from your buddy?",
    options: ["Assume both buddies learned the same procedure", "Wait until visibility drops to discuss it", "Agree on the separation procedure and signals during the pre-dive briefing", "Rely on following your buddy’s bubbles"],
    answer: 2,
    explanation: "Discuss what you will do if separated and rehearse the procedure taught by your instructor before entering the water.",
    topic: "buddy-planning",
  },
  {
    prompt: "What’s the best way to assess when you can fly after a series of dives?",
    options: ["Review current course guidance and your computer’s time-to-fly information", "Use the same interval for all single and repetitive dives", "Fly once your cylinder has cooled to room temperature", "Rely on how rested you feel after the last dive"],
    answer: 0,
    explanation: "Flying after diving adds another pressure reduction. Use current guidance and your computer’s information; don't assume all dive profiles are equivalent.",
    topic: "buddy-planning",
  },
  {
    prompt: "Does making a routine safety stop cancel out an exceeded no-decompression limit?",
    options: ["Yes, if both buddies make the same stop", "No, a routine safety stop doesn't undo an exceeded limit", "Yes, if your gas pressure stays above the planned reserve", "Yes, if you surfaced slowly after the stop"],
    answer: 1,
    explanation: "Plan to stay within the more conservative limit and keep time and gas available for a controlled ascent. A routine stop does not reset a dive profile.",
    topic: "buddy-planning",
  },
  {
    prompt: "Which distance options are described for the course watermanship swim?",
    options: ["100 m unaided or 200 m with mask, fins, and snorkel", "200 m with scuba equipment or 300 m unaided", "300 m only, regardless of swimming aids", "200 m unaided or 300 m with mask, fins, and snorkel"],
    answer: 3,
    explanation: "The course describes these two distance options in addition to the unaided survival swim or float.",
    topic: "watermanship",
  },
  {
    prompt: "Which qualification has a separate depth limit and an adult-buddy rule in the course notes?",
    options: ["Pool Diver", "Open Water Diver for adults", "Junior Open Water Diver", "The watermanship swim itself"],
    answer: 2,
    explanation: "Junior Open Water Diver has specific depth and supervision requirements. Check the current course materials for the exact limits that apply.",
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
