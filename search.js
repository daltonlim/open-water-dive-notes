const search = document.querySelector("#topic-search");
const clear = document.querySelector("#clear-search");
const count = document.querySelector("#search-count");
const empty = document.querySelector("#no-results");
const navigation = [...document.querySelectorAll(".topic-nav a")];

const normalize = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const topics = [...document.querySelectorAll(".topic")].map((element) => ({
  element,
  text: normalize(element.textContent),
}));

function filterTopics() {
  const terms = normalize(search.value).split(" ").filter(Boolean);
  let visible = 0;
  for (const { element, text } of topics) {
    const matches = terms.every((term) => text.includes(term));
    element.hidden = !matches;
    if (matches) visible++;
  }
  clear.hidden = search.value.length === 0;
  empty.hidden = visible !== 0;
  count.textContent = terms.length ? `${visible} of ${topics.length} topics` : `${topics.length} topics`;
}

function updateLocation() {
  for (const link of navigation) {
    if (link.hash === location.hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
  const topic = topics.find(({ element }) => `#${element.id}` === location.hash);
  if (topic?.element.hidden) {
    search.value = "";
    filterTopics();
    topic.element.scrollIntoView();
  }
}

function resetSearch() {
  search.value = "";
  search.focus();
  filterTopics();
}

search.addEventListener("input", filterTopics);
search.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && search.value) {
    event.preventDefault();
    resetSearch();
  }
});
clear.addEventListener("click", resetSearch);

document.addEventListener("click", (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.target.closest("a[href^='#']");
  const href = anchor?.getAttribute("href");
  if (topics.some(({ element }) => element.hidden && href === `#${element.id}`)) {
    search.value = "";
    filterTopics();
  }
});

window.addEventListener("hashchange", updateLocation);
search.closest(".search-panel").hidden = false;
filterTopics();
updateLocation();
