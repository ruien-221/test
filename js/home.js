/* Homepage: stars, search, filter, and card rendering. */
(function () {
  /* ── Stars ── */
  const starsEl = document.querySelector(".stars");
  if (starsEl) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 140; i++) {
      const s = document.createElement("span");
      const size = Math.random() * 2.2 + 0.4;
      s.style.left   = Math.random() * 100 + "%";
      s.style.top    = Math.random() * 100 + "%";
      s.style.width  = size + "px";
      s.style.height = size + "px";
      s.style.setProperty("--dur",   (2 + Math.random() * 4) + "s");
      s.style.setProperty("--delay", "-" + (Math.random() * 5) + "s");
      frag.appendChild(s);
    }
    starsEl.appendChild(frag);
  }

  /* ── State ── */
  const grid       = document.getElementById("gamesGrid");
  const noResults  = document.getElementById("noResults");
  const searchInput = document.getElementById("searchInput");
  const pills      = document.querySelectorAll(".pill");
  let activeCat    = "all";
  let searchTerm   = "";

  /* ── Filter + render ── */
  function filterAndRender() {
    const q = searchTerm.toLowerCase();
    const filtered = GAMES.filter(function (g) {
      const matchCat = activeCat === "all" || g.tag.toLowerCase() === activeCat;
      const matchQ   = !q ||
        g.title.toLowerCase().includes(q) ||
        g.blurb.toLowerCase().includes(q) ||
        g.tag.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    noResults.hidden = filtered.length > 0;

    grid.innerHTML = filtered.map(function (g, i) {
      return (
        '<a class="game-card" href="' + g.file + '"' +
        ' style="--card-color:' + g.color + ';--glow:' + g.color + '33;animation-delay:' + (i * 0.07) + 's">' +
          '<div class="game-art">' +
            '<span class="game-emoji">' + g.emoji + '</span>' +
          '</div>' +
          '<div class="game-info">' +
            '<div class="game-meta">' +
              '<span class="game-tag">' + g.tag + '</span>' +
              '<span class="game-difficulty diff-' + g.difficulty.toLowerCase() + '">' + g.difficulty + '</span>' +
            '</div>' +
            '<h3>' + g.title + '</h3>' +
            '<p>' + g.blurb + '</p>' +
            '<div class="play-btn">Play &#8594;</div>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  /* ── Events ── */
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      pills.forEach(function (p) { p.classList.remove("active"); });
      pill.classList.add("active");
      activeCat = pill.dataset.cat;
      filterAndRender();
    });
  });

  searchInput.addEventListener("input", function () {
    searchTerm = searchInput.value;
    filterAndRender();
  });

  filterAndRender();
})();
