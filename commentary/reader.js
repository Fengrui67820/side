"use strict";

const publicationTabs = [...document.querySelectorAll(".publication-tabs [role='tab']")];
const publicationPanels = publicationTabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function openPublication(selectedIndex) {
  publicationTabs.forEach((tab, index) => {
    const selected = index === selectedIndex;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    publicationPanels[index].hidden = !selected;
  });
}

publicationTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => openPublication(index));
  tab.addEventListener("keydown", (event) => {
    const lastIndex = publicationTabs.length - 1;
    let nextIndex;
    switch (event.key) {
      case "ArrowLeft":
        nextIndex = index === 0 ? lastIndex : index - 1;
        break;
      case "ArrowRight":
        nextIndex = index === lastIndex ? 0 : index + 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }
    event.preventDefault();
    openPublication(nextIndex);
    publicationTabs[nextIndex].focus();
  });
});
