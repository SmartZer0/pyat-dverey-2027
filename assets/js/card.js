(function () {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const veil = document.querySelector(".veil");
  const items = document.querySelectorAll(".reveal");

  items.forEach(function (el, index) {
    el.style.setProperty("--d", Math.min(index * 70, 420) + "ms");
  });

  requestAnimationFrame(function () {
    items.forEach(function (el) {
      el.classList.add("is-in");
    });
    if (veil) veil.classList.add("is-gone");
  });

  document.querySelectorAll("[data-go]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (reduce || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      if (veil) {
        veil.classList.remove("is-gone");
      }
      window.setTimeout(function () {
        window.location.href = link.href;
      }, 240);
    });
  });
})();
