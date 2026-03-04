(() => {
  const navHost = document.getElementById("inkverse-nav");
  const footerHost = document.getElementById("inkverse-footer");

  if (!navHost && !footerHost) {
    return;
  }

  const decodedPath = decodeURIComponent(window.location.pathname.replace(/\\/g, "/"));
  const lowerPath = decodedPath.toLowerCase();
  const isNestedPage = /\/(genre|novel|footer)\//.test(lowerPath);
  const basePrefix = isNestedPage ? "../" : "";
  const href = (target) => `${basePrefix}${target}`;

  const genreItems = [
    { file: "action.html", label: "Action" },
    { file: "adventure.html", label: "Adventure" },
    { file: "comedy.html", label: "Comedy" },
    { file: "drama.html", label: "Drama" },
    { file: "eastern.html", label: "Eastern" },
    { file: "fantasy.html", label: "Fantasy" },
    { file: "game.html", label: "Game" },
    { file: "historical.html", label: "Historical" },
    { file: "horror.html", label: "Horror" },
    { file: "martial arts.html", label: "Martial Arts" },
    { file: "mecha.html", label: "Mecha" },
    { file: "modern life.html", label: "Modern Life" },
    { file: "mystery.html", label: "Mystery" },
    { file: "psychological.html", label: "Psychological" }
  ];

  const isCurrent = (target) => {
    const normalizedTarget = `/${target.toLowerCase()}`;

    if (lowerPath.endsWith(normalizedTarget)) {
      return true;
    }

    if (target === "index.html") {
      return lowerPath.endsWith("/") || /\/inkverse26$/.test(lowerPath);
    }

    return false;
  };

  const isGenrePage = /\/genre\//.test(lowerPath);
  const currentFile = decodedPath.split("/").pop() || "";
  const currentGenreSlug = isGenrePage ? currentFile.replace(/\.html$/i, "") : "";
  const matchedGenre = genreItems.find(
    (item) => item.file.toLowerCase() === `${currentGenreSlug.toLowerCase()}.html`
  );

  const toTitleCase = (value) =>
    value
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");

  const activeGenreLabel = matchedGenre ? matchedGenre.label : toTitleCase(currentGenreSlug.replace(/-/g, " "));

  const navLink = (target, label) => {
    const active = isCurrent(target);
    return `<li class="nav-item"><a class="nav-link${active ? " active" : ""}"${
      active ? ' aria-current="page"' : ""
    } href="${href(target)}">${label}</a></li>`;
  };

  if (navHost) {
    const hideNavbar = isCurrent("index.html");

    if (hideNavbar) {
      navHost.innerHTML = "";
    } else {
      const genreDropdownItems = genreItems
        .map((item) => {
          const target = `genre/${item.file}`;
          const active = isCurrent(target);
          return `<li><a class="dropdown-item${active ? " active" : ""}"${
            active ? ' aria-current="page"' : ""
          } href="${href(target)}">${item.label}</a></li>`;
        })
        .join("");

      const navHtml = `
        <div class="iv-shell-nav-wrap">
          <nav class="navbar navbar-expand-lg bg-dark iv-shell-navbar" data-bs-theme="dark">
            <div class="container-fluid iv-shell-container">
              <a class="navbar-brand iv-shell-brand" href="${href("index.html")}">
                <img src="${href("img/inkverse.png")}" alt="InkVerse logo" width="40" height="40">
                <span>InkVerse</span>
              </a>
              <button class="navbar-toggler iv-shell-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#inkverseNavCollapse" aria-controls="inkverseNavCollapse" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="inkverseNavCollapse">
                <ul class="navbar-nav ms-auto align-items-lg-center">
                  ${navLink("catalog.html", "Catalog")}
                  ${navLink("novel/latest.html", "Latest")}
                  ${navLink("novel/popular.html", "Popular")}
                  ${navLink("novel/complete.html", "Completed")}
                  <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle${isGenrePage ? " active" : ""}" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"${
                      isGenrePage ? ' aria-current="page"' : ""
                    }>Genre</a>
                    <ul class="dropdown-menu dropdown-menu-end iv-shell-dropdown">
                      ${genreDropdownItems}
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
      `;

      const breadcrumbHtml = isGenrePage
        ? `
        <div class="iv-shell-breadcrumb" aria-label="Genre breadcrumb">
          <a href="${href("catalog.html")}">Novel</a>
          <span class="iv-shell-breadcrumb-sep">/</span>
          <span aria-current="page">${activeGenreLabel || "Genre"} Novel</span>
        </div>
      `
        : "";

      navHost.innerHTML = `${navHtml}${breadcrumbHtml}`;
    }
  }

  // Only enable the page-fill flex layout on pages that have main or catalog-wrap.
  // This prevents novel listing pages (which rely on different layout rules)
  // from being affected by a global body flex container.
  if (document.querySelector("main") || document.querySelector(".catalog-wrap")) {
    document.body.classList.add("iv-shell-fill");
  }

  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="iv-shell-footer">
        <div class="iv-shell-footer-inner">
          <ul class="iv-shell-footer-links" aria-label="Footer links">
            <li><a href="${href("footer/about.html")}">About</a></li>
            <li><a href="${href("footer/contactus.html")}">Contact</a></li>
          </ul>
          <p class="iv-shell-footer-copy">&copy; 2026 InkVerse.</p>
        </div>
      </footer>
    `;
  }
})();
