"use strict";

const menu = document.querySelector(".dropdown");
const trigger = menu.querySelector("summary");
const ticker = document.querySelector(".ticker");
if (ticker) {
  const control = ticker.querySelector(".ticker-toggle");
  control.addEventListener("click", () => {
    const paused = ticker.classList.toggle("paused");
    control.setAttribute("aria-pressed", String(paused));
    control.setAttribute("aria-label", paused ? "Reprendre le défilement" : "Mettre le bandeau en pause");
    control.firstElementChild.textContent = paused ? "▶" : "Ⅱ";
  });
}

document.addEventListener("click", event => {
  if (!menu.contains(event.target)) {
    menu.open = false;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    trigger.focus();
  }
});
