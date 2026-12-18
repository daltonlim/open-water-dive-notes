const search = document.querySelector("#glossary-query");
const clear = document.querySelector("#glossary-clear");
const count = document.querySelector("#glossary-count");
const empty = document.querySelector("#glossary-empty");
const alphabet = document.querySelector(".glossary-alphabet");

function words(text) {
  return text.toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "").match(/[\p{L}\p{N}]+/gu) ?? [];
}

const groups = [...document.querySelectorAll(".glossary-group")].map((group) => ({
  group,
  entries: [...group.querySelectorAll(".glossary-entry")].map((entry) => ({
    entry,
    tokens: [...entry.children].flatMap((part) => words(part.textContent)),
  })),
}));
const total = groups.reduce((sum, { entries }) => sum + entries.length, 0);

function filter() {
  const query = words(search.value);
  let visible = 0;
  for (const { group, entries } of groups) {
    let groupCount = 0;
    for (const { entry, tokens } of entries) {
      const match = query.every((term) => tokens.some((token) =>
        token === term || (term.length >= 3 && token.startsWith(term))));
      entry.hidden = !match;
      if (match) groupCount++;
    }
    group.hidden = groupCount === 0;
    visible += groupCount;
  }
  count.textContent = query.length ? `${visible} of ${total} terms` : `${total} terms`;
  empty.hidden = visible > 0;
  clear.hidden = search.value.length === 0;
}

function reset() {
  search.value = "";
  filter();
}

function revealTarget(id) {
  if (document.getElementById(id)?.closest("[hidden]")) reset();
}

search.addEventListener("input", filter);
search.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && search.value) {
    event.preventDefault();
    reset();
  }
});
clear.addEventListener("click", () => {
  reset();
  search.focus();
});
document.querySelector(".glossary-main").addEventListener("click", (event) => {
  const link = event.target.closest("a[href^='#']");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (alphabet.contains(link)) reset();
  else revealTarget(link.hash.slice(1));
});
window.addEventListener("hashchange", () => {
  if (document.activeElement !== search) revealTarget(location.hash.slice(1));
});

search.closest(".glossary-search").hidden = false;
filter();
revealTarget(location.hash.slice(1));
