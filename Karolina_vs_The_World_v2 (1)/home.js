/* Home page: interface language picker and redirects from old single-page links. */
(() => {
  const map = { german: "de.html", "de-library": "de.html#b1", "de-lectures": "de.html", "de-schedule": "de.html", "de-verbs": "de.html#a1", "de-numbers": "de.html#a1",
    english: "en.html", "en-library": "en.html#b2", "en-verbs": "en.html#a1", "en-numbers": "en.html#a1", georgian: "ka.html", "ka-library": "ka.html", "ka-verbs": "ka.html#a1", "ka-numbers": "ka.html#a1" };
  const target = map[decodeURIComponent(location.hash.slice(1))];
  if (target) location.replace(target);
  document.addEventListener("DOMContentLoaded", () => window.KVW_I18N?.init());
})();
