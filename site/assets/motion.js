/* Reveals on scroll: groups marked data-reveal (the example verdict, the five verdicts, the calibration sketch
   and the step groups) animate once when they come into view. The .js class is added only when the observer
   exists, so without it, or without JavaScript, everything is visible from the start. */
(function () {
  "use strict";
  var targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length || !("IntersectionObserver" in window)) { return; }
  document.documentElement.classList.add("js");
  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("is-in");
        observer.unobserve(entries[i].target);
      }
    }
  }, { rootMargin: "0px 0px -15% 0px", threshold: 0 });
  for (var j = 0; j < targets.length; j++) { observer.observe(targets[j]); }
})();
