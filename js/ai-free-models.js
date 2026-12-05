(function () {
  var root = document.getElementById("afm");
  if (!root) return;
  var buttons = root.querySelectorAll("[data-filter]");
  var cards = root.querySelectorAll("[data-types]");
  var indexLinks = root.querySelectorAll("[data-index]");

  function apply(key) {
    Array.prototype.forEach.call(buttons, function (button) {
      var on = button.getAttribute("data-filter") === key;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    Array.prototype.forEach.call(cards, function (card) {
      var types = (card.getAttribute("data-types") || "").split(",");
      var show = key === "all" || types.indexOf(key) !== -1;
      if (show) card.removeAttribute("hidden");
      else card.setAttribute("hidden", "");
    });
    Array.prototype.forEach.call(indexLinks, function (link) {
      var id = link.getAttribute("data-index");
      var card = root.querySelector('[data-testid="ai-card-' + id + '"]');
      if (card && card.hasAttribute("hidden")) link.setAttribute("hidden", "");
      else link.removeAttribute("hidden");
    });
  }

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-filter");
      if (button.getAttribute("aria-pressed") === "true" && key !== "all") {
        apply("all");
      } else {
        apply(key);
      }
    });
  });
})();
