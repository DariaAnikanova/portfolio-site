// Keeps the copyright year current. The HTML holds a fallback year in case this doesn't run.
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
