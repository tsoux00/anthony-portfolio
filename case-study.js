/*
 * Case-study pages: theme toggle (same storage key and behaviour as the home
 * page). The initial theme is applied by a small inline script in <head> so
 * dark mode never flashes light first.
 */
(function () {
  "use strict";

  var toggle = document.getElementById("themeToggle");
  if (!toggle) return;
  var html = document.documentElement;

  toggle.addEventListener("click", function () {
    var dark = html.getAttribute("data-theme") === "dark";
    if (dark) {
      html.removeAttribute("data-theme");
    } else {
      html.setAttribute("data-theme", "dark");
    }
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch (e) {
      /* storage unavailable (private mode): theme still switches */
    }
  });
})();
