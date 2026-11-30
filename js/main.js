(function () {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navDrawer = document.querySelector("[data-nav-drawer]");
  const closeNavLinks = document.querySelectorAll("[data-close-nav]");

  function setNavOpen(open) {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navDrawer.classList.toggle("is-open", open);
    navDrawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle && navDrawer) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    navDrawer.addEventListener("click", function (event) {
      if (event.target === navDrawer) setNavOpen(false);
    });

    closeNavLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNavOpen(false);
    });

    setNavOpen(false);
  }

  const expandBtn = document.querySelector("[data-expand-resources]");
  const resourceGroups = document.querySelector("[data-resource-groups]");

  if (expandBtn && resourceGroups) {
    let expanded = false;
    expandBtn.addEventListener("click", function () {
      expanded = !expanded;
      resourceGroups.querySelectorAll("details").forEach(function (detail) {
        detail.open = expanded;
      });
      expandBtn.textContent = expanded ? "Collapse all" : "Expand all";
    });
  }

  document.querySelectorAll("[data-video-facade]").forEach(function (videoFacade) {
    const videoId = videoFacade.getAttribute("data-youtube-id");
    const start = videoFacade.getAttribute("data-youtube-start") || "0";
    const playBtn = videoFacade.querySelector(".video-facade__play");

    function loadVideo() {
      if (!videoId || videoFacade.querySelector("iframe")) return;
      const iframe = document.createElement("iframe");
      iframe.setAttribute(
        "src",
        "https://www.youtube-nocookie.com/embed/" +
          videoId +
          "?autoplay=1&rel=0&start=" +
          encodeURIComponent(start)
      );
      iframe.setAttribute("title", playBtn ? playBtn.textContent : "YouTube video");
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      );
      iframe.setAttribute("allowfullscreen", "");
      videoFacade.innerHTML = "";
      videoFacade.appendChild(iframe);
    }

    if (playBtn) {
      playBtn.addEventListener("click", loadVideo);
    }
  });

  const chipBar = document.querySelector("[data-resource-chips]");
  const cards = document.querySelectorAll("[data-resource-card]");
  const countEl = document.querySelector("[data-resource-count]");

  function updateResourceFilter(type) {
    let shown = 0;
    cards.forEach(function (card) {
      const cardType = card.getAttribute("data-resource-type");
      const match = type === "all" || cardType === type;
      card.classList.toggle("is-hidden", !match);
      if (match) shown += 1;
    });
    if (countEl) countEl.textContent = "Showing " + shown + " of " + cards.length;
  }

  if (chipBar && cards.length) {
    chipBar.querySelectorAll("[data-resource-chip]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const type = chip.getAttribute("data-resource-chip");
        chipBar.querySelectorAll("[data-resource-chip]").forEach(function (c) {
          c.setAttribute("aria-pressed", String(c === chip));
        });
        updateResourceFilter(type);
      });
    });
    updateResourceFilter("all");
  }
})();