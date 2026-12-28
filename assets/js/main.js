// Keeps the year in the footer current. The page works fully without JavaScript.
for (const el of document.querySelectorAll("[data-current-year]")) {
  el.textContent = new Date().getFullYear();
}
