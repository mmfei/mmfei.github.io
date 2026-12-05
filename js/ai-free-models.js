(function () {
  var root = document.getElementById("afm");
  if (!root) return;
  var buttons = root.querySelectorAll("[data-filter]");
  var cards = root.querySelectorAll("[data-types]");
  var status = document.getElementById("afm-status");
  var empty = document.getElementById("afm-empty");
  var allBtn = root.querySelector('[data-filter="all"]');

  function selected() {
    var keys = [];
    Array.prototype.forEach.call(buttons, function (button) {
      if (button.getAttribute("data-filter") === "all") return;
      if (button.getAttribute("aria-pressed") === "true") keys.push(button.getAttribute("data-filter"));
    });
    return keys;
  }

  function apply() {
    var keys = selected();
    var showAll = keys.length === 0;
    var count = 0;
    if (allBtn) allBtn.setAttribute("aria-pressed", showAll ? "true" : "false");
    Array.prototype.forEach.call(cards, function (card) {
      var types = (card.getAttribute("data-types") || "").split(",");
      var show = showAll;
      if (!show) {
        for (var i = 0; i < types.length; i += 1) {
          if (keys.indexOf(types[i]) !== -1) {
            show = true;
            break;
          }
        }
      }
      if (show) {
        card.removeAttribute("hidden");
        count += 1;
      } else {
        card.setAttribute("hidden", "");
      }
    });
    if (empty) {
      if (count === 0) empty.removeAttribute("hidden");
      else empty.setAttribute("hidden", "");
    }
    if (status) {
      status.textContent = showAll
        ? "当前：全部，显示 " + count + " 条。"
        : "当前：" + keys.join("、") + "，显示 " + count + " 条。命中任一类型即显示。";
    }
  }

  Array.prototype.forEach.call(buttons, function (button) {
    button.addEventListener("click", function () {
      var key = button.getAttribute("data-filter");
      if (key === "all") {
        Array.prototype.forEach.call(buttons, function (item) {
          if (item.getAttribute("data-filter") !== "all") item.setAttribute("aria-pressed", "false");
        });
      } else {
        var on = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", on ? "false" : "true");
      }
      apply();
    });
  });
})();
