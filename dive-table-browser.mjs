import {
  DEPTHS, FIRST_DIVE, GROUPS, intervalBands, firstDiveCell, repetitiveDiveCell,
  lookupFirstDive, lookupSurfaceInterval, lookupRepetitiveDive, lookupRepeatEnd,
} from "./dive-table-data.mjs";

const app = document.querySelector(".dive-tables-app");
const switches = [...app.querySelectorAll(".dive-tables-switch button")];
const panels = switches.map((button) => document.getElementById(button.getAttribute("aria-controls")));
const [firstPanel, intervalPanel, repeatPanel] = panels;
const [firstGrid, intervalGrid, repeatGrid] = panels.map((panel) => panel.querySelector(".dive-table-scroll"));
const firstDepth = app.querySelector("#dive-first-depth");
const bottomTime = app.querySelector("#dive-bottom-time");
const endGroup = app.querySelector("#dive-ending-group");
const surfaceTime = app.querySelector("#dive-surface-time");
const repeatDepth = app.querySelector("#dive-repeat-depth");
const startGroup = app.querySelector("#dive-starting-group");
const exampleProfile = document.querySelector("#dive-example-profile");
const workedExample = document.querySelector("#dive-worked-example");
const repeatTime = workedExample.querySelector("#dive-repeat-time");
const exampleFirst = workedExample.querySelector("#dive-example-first");
const exampleInterval = workedExample.querySelector("#dive-example-interval");
const exampleRepeat = workedExample.querySelector("#dive-example-repeat");
const exampleReturn = workedExample.querySelector("#dive-example-return");

const errors = {
  "invalid-depth": "Enter a depth greater than 0 m.",
  "outside-depth": "This table ends at 40 m. No matching depth row.",
  "invalid-time": "Enter a bottom time greater than 0 minutes.",
  "invalid-interval": "Enter the surface interval in whole minutes.",
  "short-interval": "The minimum interval shown in this table is 10 minutes.",
  "outside-interval": "The last band ends at 720 minutes (12 hours). This table has no band beyond that.",
  "invalid-group": "Choose a pressure group from A to M.",
  "no-cell": "The table has no entry for this group at that depth.",
};

function element(tag, text) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  return node;
}

function createTable(scroller, caption, headings, rows) {
  const table = element("table");
  table.append(element("caption", caption));
  const header = table.createTHead().insertRow();
  for (const label of headings) {
    const cell = element("th", label);
    cell.scope = "col";
    header.append(cell);
  }
  const body = table.createTBody();
  for (const [label, ...values] of rows) {
    const row = body.insertRow();
    const heading = element("th", label);
    heading.scope = "row";
    row.append(heading);
    for (const value of values) {
      const cell = row.insertCell();
      if (Array.isArray(value)) {
        const [residual, adjusted] = value;
        const top = element("span", residual);
        const bottom = element("span", adjusted);
        const sr = element("span", "Residual time: ");
        const srBottom = element("span", "Adjusted limit: ");
        sr.className = srBottom.className = "dive-table-sr";
        top.prepend(sr);
        bottom.prepend(srBottom);
        bottom.className = "dive-table-adjusted";
        cell.append(top, bottom);
      } else {
        cell.textContent = value ?? "—";
      }
    }
  }
  scroller.replaceChildren(table);
  return table;
}

function highlight(scroller, table, rowIndex, columnIndex) {
  for (const node of table.querySelectorAll(".dive-row-match, .dive-col-match, .dive-cell-match")) {
    node.classList.remove("dive-row-match", "dive-col-match", "dive-cell-match");
  }
  const column = table.tHead.rows[0].cells[columnIndex];
  const row = table.tBodies[0].rows[rowIndex];
  const cell = row?.cells[columnIndex];
  column?.classList.add("dive-col-match");
  row?.classList.add("dive-row-match");
  cell?.classList.add("dive-cell-match");

  if (!row || !scroller.clientWidth) return;
  const viewport = scroller.getBoundingClientRect();
  const stickyWidth = row.cells[0].getBoundingClientRect().width;
  const stickyHeight = table.tHead.getBoundingClientRect().height;
  const top = viewport.top + scroller.clientTop;
  const left = viewport.left + scroller.clientLeft;
  const rowBounds = row.getBoundingClientRect();
  if (rowBounds.top < top + stickyHeight || rowBounds.bottom > top + scroller.clientHeight) {
    scroller.scrollTop += rowBounds.top - top - stickyHeight;
  }
  if (cell && columnIndex > 0) {
    const bounds = cell.getBoundingClientRect();
    if (bounds.left < left + stickyWidth || bounds.right > left + scroller.clientWidth) {
      scroller.scrollLeft += bounds.left - left - stickyWidth - 1;
    }
  }
}

function showResult(panel, { badge, title, detail, error }) {
  const output = panel.querySelector(".dive-table-result");
  const text = error ?? `${title}. ${detail}`;
  if (output.dataset.result === text) return;
  output.dataset.result = text;
  output.closest(".dive-table-summary").classList.toggle("dive-result-error", Boolean(error));
  if (error) {
    output.textContent = error;
    return;
  }
  const marker = element("span", badge);
  marker.className = "dive-result-badge";
  marker.setAttribute("aria-hidden", "true");
  const copy = element("div");
  copy.append(element("strong", title), element("span", detail));
  output.replaceChildren(marker, copy);
}

function setNext(panel, group, number) {
  const button = panel.querySelector(".dive-table-next");
  button.hidden = !group;
  if (group) button.textContent = `Use group ${group} in Table ${number}`;
}

function showPanel(index) {
  panels.forEach((panel, i) => {
    panel.hidden = i !== index;
    switches[i].setAttribute("aria-pressed", String(i === index));
  });
  renderers[index]();
}

function updateFirst() {
  const depth = firstDepth.valueAsNumber;
  const time = bottomTime.valueAsNumber;
  const result = lookupFirstDive(depth, time);
  const { group, limit, error } = result;
  showResult(firstPanel, {
    badge: group,
    title: `Ending group ${group}`,
    detail: `${result.depth} m row · ${result.time} min cell · ${limit} min NDL`,
    error: error === "above-limit"
      ? `${time} min exceeds the ${limit} min no-decompression limit at the ${result.depth} m row.`
      : errors[error],
  });
  setNext(firstPanel, group, 2);
  highlight(firstGrid, firstTable, DEPTHS.indexOf(result.depth), group ? GROUPS.indexOf(group) + 2 : -1);
}

function hoursAndMinutes(minutes) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

let intervalTable;
let displayedGroup;
function updateInterval() {
  const start = endGroup.value;
  const minutes = surfaceTime.valueAsNumber;
  const result = lookupSurfaceInterval(start, minutes);
  const bands = intervalBands(start);
  intervalGrid.hidden = !start;
  if (start !== displayedGroup) {
    intervalTable = createTable(intervalGrid, `Table 2 · Starting group ${start}`, ["Band (h:mm)", "New group"],
      bands.map(({ first, last, group }) => [`${hoursAndMinutes(first)}–${hoursAndMinutes(last)}`, group]));
    intervalGrid.scrollTop = 0;
    displayedGroup = start;
  }
  showResult(intervalPanel, {
    badge: result.group,
    title: `New group ${result.group}`,
    detail: `Group ${start} · ${minutes} min falls in the ${result.first}–${result.last} min band.`,
    error: errors[result.error],
  });
  setNext(intervalPanel, result.group, 3);
  highlight(intervalGrid, intervalTable, bands.findIndex(({ group }) => group === result.group), 1);
}

function updateRepeat() {
  const depth = repeatDepth.valueAsNumber;
  const group = startGroup.value;
  const result = lookupRepetitiveDive(depth, group);
  showResult(repeatPanel, {
    badge: result.adjusted,
    title: `${result.adjusted} min adjusted limit`,
    detail: `${result.depth} m / group ${group} · ${result.residual} min residual. ${result.limit} − ${result.residual} = ${result.adjusted} min.`,
    error: errors[result.error],
  });
  highlight(repeatGrid, repeatTable, DEPTHS.indexOf(result.depth), GROUPS.indexOf(group) + 1);
}

function carryFirstGroup() {
  const first = lookupFirstDive(firstDepth.valueAsNumber, bottomTime.valueAsNumber);
  endGroup.value = first.group ?? "";
  carryIntervalGroup();
}

function carryIntervalGroup() {
  const interval = lookupSurfaceInterval(endGroup.value, surfaceTime.valueAsNumber);
  startGroup.value = interval.group ?? "";
}

const number = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 8 });

function displayInput(value, unit) {
  return Number.isFinite(value) ? `${number.format(value)} ${unit}` : "—";
}

function describeDepth(actual, row) {
  return actual === row ? `${row} m` : `${number.format(actual)} m, rounded up to the ${row} m row`;
}

function describeGroup(previous, selected) {
  if (previous === selected) return "";
  return previous
    ? `Independent lookup: you chose group ${selected} instead of group ${previous}. `
    : `Independent lookup: no group was carried forward, so this uses your selection of group ${selected}. `;
}

function updateExample() {
  const depth = firstDepth.valueAsNumber;
  const time = bottomTime.valueAsNumber;
  const minutes = surfaceTime.valueAsNumber;
  const secondDepth = repeatDepth.valueAsNumber;
  const secondTime = repeatTime.valueAsNumber;
  const first = lookupFirstDive(depth, time);
  const interval = lookupSurfaceInterval(endGroup.value, minutes);
  const repeat = lookupRepetitiveDive(secondDepth, startGroup.value);
  const finish = lookupRepeatEnd(repeat, secondTime);

  exampleProfile.textContent = `First dive: ${displayInput(depth, "m")} / ${displayInput(time, "min")} · Surface interval: ${displayInput(minutes, "min")} · Second dive: ${displayInput(secondDepth, "m")} / ${displayInput(secondTime, "min")}.`;
  exampleFirst.textContent = first.error === "above-limit"
    ? `${number.format(time)} min exceeds the ${first.limit} min limit at the ${first.depth} m row. No ending group is available.`
    : errors[first.error] ?? `At ${describeDepth(depth, first.depth)}, look up ${number.format(time)} min${time === first.time ? "" : `, rounded up to the ${first.time} min cell`}. The ending pressure group is ${first.group}.`;

  exampleInterval.textContent = endGroup.value
    ? describeGroup(first.group, endGroup.value) + (errors[interval.error] ??
      `From group ${endGroup.value}, ${minutes} min falls in the ${interval.first}–${interval.last} min band. The new pressure group is ${interval.group}.`)
    : "A starting pressure group is needed. Fix Table 1 or choose a group in Table 2 for an independent lookup.";

  exampleRepeat.textContent = startGroup.value
    ? describeGroup(interval.group, startGroup.value) + (errors[repeat.error] ??
      `Use ${describeDepth(secondDepth, repeat.depth)} and group ${repeat.group}. Top: ${repeat.residual} min of residual nitrogen time. Bottom: ${repeat.limit} − ${repeat.residual} = ${repeat.adjusted} min adjusted no-decompression limit.`)
    : "A starting pressure group is needed. Fix Table 2 or choose a group in Table 3 for an independent lookup.";

  const summary = finish.error === "no-repeat-cell"
    ? "Find a valid Table 3 cell to calculate total nitrogen time and the ending group."
    : finish.error === "invalid-time"
      ? "Enter a second-dive bottom time greater than 0 minutes."
      : finish.error === "above-limit"
        ? `${number.format(secondTime)} min exceeds the ${repeat.adjusted} min adjusted limit. No ending group is available for this example.`
        : `${repeat.residual} + ${number.format(secondTime)} = ${number.format(finish.total)} min total nitrogen time. Return to Table 1 at ${finish.depth} m${finish.total === finish.time ? ` and use the ${finish.time} min cell` : ` and round up to the ${finish.time} min cell`}: ending group ${finish.group}.`;
  if (exampleReturn.textContent !== summary) exampleReturn.textContent = summary;
}

for (const select of [endGroup, startGroup]) {
  const placeholder = element("option", "Choose a group");
  placeholder.value = "";
  select.replaceChildren(placeholder, ...GROUPS.map((group) => element("option", group)));
}

const firstTable = createTable(firstGrid, "Table 1 · Bottom time (minutes) → ending group", ["Depth", "NDL", ...GROUPS],
  DEPTHS.map((depth) => [`${depth} m`, FIRST_DIVE[depth][0], ...GROUPS.map((group) => firstDiveCell(depth, group))]));
const repeatTable = createTable(repeatGrid, "Table 3 · Residual time / adjusted limit (minutes)", ["Depth", ...GROUPS],
  DEPTHS.map((depth) => [`${depth} m`, ...GROUPS.map((group) => {
    const pair = repetitiveDiveCell(depth, group);
    return pair ? [pair.residual, pair.adjusted] : null;
  })]));

const renderers = [updateFirst, updateInterval, updateRepeat];
for (const [controls, render, carry] of [
  [[firstDepth, bottomTime], updateFirst, carryFirstGroup],
  [[endGroup, surfaceTime], updateInterval, carryIntervalGroup],
  [[repeatDepth, startGroup], updateRepeat],
]) {
  for (const control of controls) {
    control.addEventListener("input", () => {
      carry?.();
      render();
      updateExample();
    });
  }
}
repeatTime.addEventListener("input", updateExample);
switches.forEach((button, index) => button.addEventListener("click", () => showPanel(index)));
firstPanel.querySelector(".dive-table-next").addEventListener("click", () => {
  const { group } = lookupFirstDive(firstDepth.valueAsNumber, bottomTime.valueAsNumber);
  if (!group) return;
  endGroup.value = group;
  carryIntervalGroup();
  showPanel(1);
  updateExample();
  endGroup.focus();
});
intervalPanel.querySelector(".dive-table-next").addEventListener("click", () => {
  const { group } = lookupSurfaceInterval(endGroup.value, surfaceTime.valueAsNumber);
  if (!group) return;
  startGroup.value = group;
  showPanel(2);
  updateExample();
  startGroup.focus();
});

app.hidden = false;
workedExample.querySelector("#dive-example-live").hidden = false;
workedExample.querySelector("#dive-example-controls").hidden = false;
carryFirstGroup();
showPanel(0);
updateExample();
