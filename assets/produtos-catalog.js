(function () {
  var WHATSAPP = "https://chat.whatsapp.com/CpoiIA3yB8R5bRvczwyYsc";
  var items = window.HYPE_PRODUTOS || [];

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(value) {
    return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function render(grid) {
    grid.innerHTML = items.map(function (item, index) {
      var name = esc(item.name);
      var loading = index < 6 ? "eager" : "lazy";
      var priority = index < 3 ? ' fetchpriority="high"' : "";
      return (
        '<article class="product" id="' + esc(item.id) + '" data-category="' + esc(item.category) + '" data-name="' + name + '">' +
          '<div class="frame">' +
            '<img src="/assets/images/produtos/' + esc(item.image) + '" width="' + Number(item.width) + '" height="' + Number(item.height) + '" alt="' + name + '" loading="' + loading + '" decoding="async"' + priority + ">" +
          "</div>" +
          '<div class="product-body">' +
            '<h3 class="product-name">' + name + "</h3>" +
            '<a class="cta" href="' + WHATSAPP + '" target="_blank" rel="noopener noreferrer" aria-label="Verificar disponibilidade: ' + name + '">Verificar disponibilidade</a>' +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function init(root) {
    var grid = root.querySelector("[data-grid]");
    var countEl = root.querySelector("[data-count]");
    var empty = root.querySelector("[data-empty]");
    var input = root.querySelector("[data-search]");
    var buttons = root.querySelectorAll("[data-filter]");
    if (!grid || !items.length) return;

    render(grid);
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".product"));
    var category = "todos";

    function apply() {
      var query = norm(input ? input.value.trim() : "");
      var visible = 0;
      cards.forEach(function (card) {
        var matchesCategory = category === "todos" || card.getAttribute("data-category") === category;
        var matchesQuery = !query || norm(card.getAttribute("data-name")).indexOf(query) !== -1;
        var show = matchesCategory && matchesQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (countEl) countEl.textContent = visible === 1 ? "1 produto" : visible + " produtos";
      if (empty) empty.hidden = visible !== 0;
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        category = button.getAttribute("data-filter");
        buttons.forEach(function (item) {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        apply();
      });
    });

    if (input) input.addEventListener("input", apply);
    apply();
  }

  document.querySelectorAll("[data-hype-catalog]").forEach(init);
}());
