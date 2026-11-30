"use strict";

const languageButtons = [...document.querySelectorAll("[data-language]")];
const workflow = document.querySelector(".workflow");
const steps = [...workflow.querySelectorAll("a[href^='#']")];
const sections = steps.map((step) => document.querySelector(step.hash));
const header = document.querySelector(".site-header");
const storageKey = "lf-portfolio-language";
const titles = {zh: document.title, en: document.documentElement.dataset.titleEn};

function decorateSky(sky) {
  const positions = [
    [3, 12, 14], [6, 23, 4], [2, 39, 9], [4, 58, 12], [8, 72, 4], [4, 90, 10],
    [14, 6, 7], [19, 27, 4], [22, 78, 6], [30, 18, 8], [32, 92, 4], [37, 62, 5],
    [47, 8, 5], [54, 31, 4], [58, 85, 5], [64, 45, 5], [69, 16, 7], [74, 68, 4],
    [82, 7, 9], [85, 87, 4], [93, 13, 13], [97, 24, 6], [95, 39, 4], [92, 55, 9],
    [96, 69, 15], [90, 78, 4], [96, 90, 9], [89, 96, 5],
  ];
  const stars = document.createDocumentFragment();
  positions.forEach(([x, y, size], index) => {
    const star = document.createElement("span");
    star.className = "case-star";
    if (size <= 4) star.classList.add("case-star--dot");
    if (x > 9 && x < 90) star.classList.add("case-star--faint");
    star.style.setProperty("--star-x", `${x}%`);
    star.style.setProperty("--star-y", `${y}%`);
    star.style.setProperty("--star-size", `${size}px`);
    star.style.setProperty("--star-delay", `${-(index * 1.7 % 9).toFixed(1)}s`);
    star.style.setProperty("--star-period", `${6 + index % 5}s`);
    stars.append(star);
  });
  sky.append(stars);
}

function setLanguage(language) {
  document.documentElement.dataset.lang = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  if (titles[language]) document.title = titles[language];
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
  for (const element of document.querySelectorAll("[data-aria-zh]")) {
    element.setAttribute("aria-label", language === "zh" ? element.dataset.ariaZh : element.dataset.ariaEn);
  }
  for (const image of document.querySelectorAll("[data-alt-zh]")) {
    image.alt = language === "zh" ? image.dataset.altZh : image.dataset.altEn;
  }
  try { localStorage.setItem(storageKey, language); } catch {}
  requestScrollUpdate();
}

function selectStep(index) {
  steps.forEach((step, stepIndex) => {
    if (stepIndex === index) step.setAttribute("aria-current", "location");
    else step.removeAttribute("aria-current");
  });
}

let scrollUpdatePending = false;
function requestScrollUpdate() {
  if (scrollUpdatePending) return;
  scrollUpdatePending = true;
  requestAnimationFrame(() => {
    scrollUpdatePending = false;
    const trigger = header.getBoundingClientRect().bottom + Math.min(window.innerHeight * .17, 110);
    let active = 0;
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= trigger) active = index;
    });
    const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    selectStep(atBottom ? steps.length - 1 : active);
  });
}

for (const button of languageButtons) {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
}
steps.forEach((step, index) => step.addEventListener("click", () => selectStep(index)));
window.addEventListener("scroll", requestScrollUpdate, {passive: true});
window.addEventListener("resize", requestScrollUpdate);
window.addEventListener("load", requestScrollUpdate, {once: true});
let savedLanguage;
try { savedLanguage = localStorage.getItem(storageKey); } catch {}
setLanguage(savedLanguage === "en" ? "en" : "zh");
const sky = document.querySelector(".case-ambient");
if (sky) decorateSky(sky);
