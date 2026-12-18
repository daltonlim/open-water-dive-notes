const walkthrough = document.querySelector(".table-walkthrough");
const summary = walkthrough.querySelector("summary");
const frame = walkthrough.querySelector(".table-walkthrough-image");
const imageTemplate = walkthrough.querySelector("template");
const playLabel = summary.textContent;
let playCount = 0;

function updateWalkthrough() {
  if (!walkthrough.open) {
    frame.replaceChildren();
    summary.textContent = playLabel;
    return;
  }
  if (frame.firstChild) return;

  const image = imageTemplate.content.firstElementChild.cloneNode();
  if (playCount > 0) {
    const url = new URL(image.getAttribute("src"), document.baseURI);
    url.searchParams.set("replay", playCount);
    image.src = url.href;
  }
  playCount++;
  frame.replaceChildren(image);
  summary.textContent = "Hide the table walkthrough";
}

walkthrough.addEventListener("toggle", updateWalkthrough);
updateWalkthrough();
