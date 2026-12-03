/*
 * Screenshot preview for the AI agent cards and case-study pages.
 *
 * Any <button data-lightbox data-full="..."> opens its full-size image in a
 * native <dialog> (showModal), so focus is trapped inside it, Esc closes it,
 * and focus returns to the button that opened it. Clicking the backdrop also
 * closes it. The dialog is built once, on first use.
 */
(function () {
  "use strict";

  var triggers = document.querySelectorAll("[data-lightbox]");
  if (!triggers.length) return;

  var dialog = null;
  var img = null;
  var caption = null;
  var lastTrigger = null;

  var CLOSE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Screenshot preview");
    // Keep Lenis smooth-scroll from scrolling the page behind the dialog
    dialog.setAttribute("data-lenis-prevent", "");
    dialog.innerHTML =
      '<figure class="lightbox__figure">' +
      '<img class="lightbox__img" alt="" decoding="async">' +
      '<figcaption class="lightbox__caption"></figcaption>' +
      "</figure>" +
      '<button type="button" class="lightbox__close" aria-label="Close preview">' +
      CLOSE_ICON +
      "</button>";
    document.body.appendChild(dialog);

    img = dialog.querySelector(".lightbox__img");
    caption = dialog.querySelector(".lightbox__caption");

    dialog.querySelector(".lightbox__close").addEventListener("click", function () {
      dialog.close();
    });

    // A click on the backdrop lands on the <dialog> element itself
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("lightbox-open");
      img.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  function open(trigger) {
    if (!dialog) build();
    lastTrigger = trigger;

    var thumb = trigger.querySelector("img");
    img.width = Number(trigger.getAttribute("data-full-width")) || 0;
    img.height = Number(trigger.getAttribute("data-full-height")) || 0;
    img.src = trigger.getAttribute("data-full");
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = trigger.getAttribute("data-caption") || "";

    document.documentElement.classList.add("lightbox-open");
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      // Very old browsers without <dialog>: open the image directly
      window.open(img.src, "_blank", "noopener");
    }
  }

  Array.prototype.forEach.call(triggers, function (trigger) {
    trigger.addEventListener("click", function () {
      open(trigger);
    });
  });
})();
