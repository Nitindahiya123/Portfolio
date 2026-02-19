const toastTimeout = { id: null };

function createLinkAction({
  label,
  href,
  variant = "ghost",
  newTab = true,
  disabledLabel
}) {
  if (!href) {
    const fallback = disabledLabel || `${label} Soon`;
    return `<span class="button ${variant} disabled" aria-disabled="true">${fallback}</span>`;
  }

  const targetAttrs = newTab ? ' target="_blank" rel="noreferrer"' : "";
  return `<a class="button ${variant} magnetic-action" data-magnetic href="${href}"${targetAttrs}>${label}</a>`;
}

function createCaseStudyAction(href) {
  return createLinkAction({
    label: "Case Study",
    href,
    variant: "ghost",
    newTab: false,
    disabledLabel: "Case Study Soon"
  });
}

function buildProjectCard(project, compact = false) {
  const metricMarkup = project.metrics
    .map((metric) => `<li>${metric}</li>`)
    .join("");

  const highlightMarkup = project.highlights
    .slice(0, compact ? 2 : 3)
    .map((point) => `<li>${point}</li>`)
    .join("");

  const actionMarkup = [
    createCaseStudyAction(project.links.caseStudy),
    createLinkAction({ label: "Live", href: project.links.demo, variant: "primary" }),
    createLinkAction({
      label: "GitHub",
      href: project.links.github,
      variant: "ghost",
      disabledLabel: "GitHub Soon"
    })
  ]
    .filter(Boolean)
    .join("");

  return `
    <article class="project-card reveal" data-tilt>
      <div class="shine-layer" aria-hidden="true"></div>
      <div class="project-head">
        <div>
          <p class="project-type">${project.type}</p>
          <h3>${project.title}</h3>
        </div>
        <span class="status-pill">${project.status}</span>
      </div>
      <p class="project-subtitle">${project.subtitle}</p>
      <ul class="metric-list">${metricMarkup}</ul>
      <ul class="highlight-list">${highlightMarkup}</ul>
      <p class="project-stack">${project.tech.join(" • ")}</p>
      <p class="project-period">${project.period}</p>
      <div class="project-actions">${actionMarkup}</div>
    </article>
  `;
}

function triggerDeckPanelSwap(panelNode) {
  if (!panelNode) {
    return;
  }

  panelNode.classList.remove("panel-swap");
  void panelNode.offsetWidth;
  panelNode.classList.add("panel-swap");
}

export function bindSiteConfig(config) {
  const normalizedPath = window.location.pathname.replace(/\\/g, "/");
  const pathPrefix = normalizedPath.includes("/projects/") ? "../" : "";
  const resumeHref = `${pathPrefix}${config.resumePath}`;
  const themeColors = config.theme?.colors;

  if (themeColors) {
    const root = document.documentElement.style;
    root.setProperty("--bg", themeColors.bg);
    root.setProperty("--surface", themeColors.surface);
    root.setProperty("--surface-strong", themeColors.surface);
    root.setProperty("--text", themeColors.text);
    root.setProperty("--muted", themeColors.muted);
    root.setProperty("--accent", themeColors.accent);
    root.setProperty("--accent-soft", themeColors.accentSoft);
    root.setProperty("--accent-cold", themeColors.accentCold);
    root.setProperty("--line", themeColors.line);
  }

  document.querySelectorAll("[data-person-name]").forEach((node) => {
    node.textContent = config.name;
  });

  document.querySelectorAll("[data-person-role]").forEach((node) => {
    node.textContent = config.role;
  });

  document.querySelectorAll("[data-person-location]").forEach((node) => {
    node.textContent = config.location;
  });

  document.querySelectorAll("[data-person-initials]").forEach((node) => {
    node.textContent = config.initials;
  });

  document.querySelectorAll("[data-hero-title]").forEach((node) => {
    node.textContent = config.hero.title;
  });

  document.querySelectorAll("[data-hero-summary]").forEach((node) => {
    node.textContent = config.hero.summary;
  });

  document.querySelectorAll("[data-resume-link]").forEach((anchor) => {
    anchor.setAttribute("href", resumeHref);
  });

  const emailAnchor = document.querySelector("[data-email-link]");
  if (emailAnchor) {
    emailAnchor.textContent = config.email;
    emailAnchor.setAttribute("href", `mailto:${config.email}`);
  }

  const linkedinAnchor = document.querySelector("[data-linkedin-link]");
  if (linkedinAnchor) {
    linkedinAnchor.setAttribute("href", config.linkedin);
  }

  const quickStats = document.getElementById("quick-stats");
  if (quickStats) {
    quickStats.innerHTML = config.quickStats
      .map(
        (stat) => `
        <li class="reveal">
          <p class="stat-label">${stat.label}</p>
          <p class="stat-value">${stat.value}</p>
        </li>
      `
      )
      .join("");
  }

  const phoneRow = document.getElementById("phone-row");
  if (phoneRow) {
    phoneRow.hidden = !config.contactVisibility.phone;
    if (config.contactVisibility.phone) {
      phoneRow.textContent = config.phone;
    }
  }
}

export function renderProjects(projects) {
  const featuredContainer = document.getElementById("project-carousel");
  const supportingContainer = document.getElementById("project-grid");

  if (featuredContainer) {
    featuredContainer.innerHTML = projects
      .filter((project) => project.featured)
      .map((project) => buildProjectCard(project, true))
      .join("");
  }

  if (supportingContainer) {
    supportingContainer.innerHTML = projects
      .filter((project) => !project.featured)
      .map((project) => buildProjectCard(project, false))
      .join("");
  }
}

export function renderCommandDeck(projects) {
  const orbit = document.getElementById("deck-orbit");
  const panel = document.getElementById("deck-panel");
  if (!orbit || !panel) {
    return;
  }

  const ordered = projects
    .filter((project) => project.deck)
    .sort((left, right) => left.deck.orbitIndex - right.deck.orbitIndex);

  if (ordered.length === 0) {
    return;
  }

  const angleStep = 360 / ordered.length;

  orbit.innerHTML = ordered
    .map((project, index) => {
      const angle = angleStep * index;
      return `
      <button
        type="button"
        id="deck-tab-${project.id}"
        class="deck-node priority-${project.deck.priority}"
        role="tab"
        aria-controls="deck-panel"
        aria-selected="false"
        tabindex="-1"
        data-project-id="${project.id}"
        style="--node-angle:${angle}deg;--node-angle-neg:${-angle}deg"
      >
        <span class="deck-node-command">${project.deck.command}</span>
        <span class="deck-node-short">${project.deck.short}</span>
      </button>
    `;
    })
    .join("");

  const nodes = Array.from(orbit.querySelectorAll(".deck-node"));

  const setActive = (nextIndex, focusTarget = false) => {
    const safeIndex =
      ((nextIndex % ordered.length) + ordered.length) % ordered.length;
    const project = ordered[safeIndex];

    nodes.forEach((node, index) => {
      const active = index === safeIndex;
      node.classList.toggle("active", active);
      node.setAttribute("aria-selected", String(active));
      node.tabIndex = active ? 0 : -1;
      if (active && focusTarget) {
        node.focus();
      }
    });

    const typeNode = document.getElementById("deck-type");
    const titleNode = document.getElementById("deck-title");
    const subtitleNode = document.getElementById("deck-subtitle");
    const stackNode = document.getElementById("deck-stack");
    const metricsNode = document.getElementById("deck-metrics");
    const actionsNode = document.getElementById("deck-actions");
    const commandNode = document.getElementById("deck-active-command");
    const shortNode = document.getElementById("deck-active-short");

    if (typeNode) {
      typeNode.textContent = project.type;
    }
    if (titleNode) {
      titleNode.textContent = project.title;
    }
    if (subtitleNode) {
      subtitleNode.textContent = project.subtitle;
    }
    if (stackNode) {
      stackNode.textContent = project.tech.join(" • ");
    }
    if (commandNode) {
      commandNode.textContent = project.deck.command;
    }
    if (shortNode) {
      shortNode.textContent = project.deck.short;
    }

    if (metricsNode) {
      metricsNode.innerHTML = project.metrics
        .map((metric) => `<li>${metric}</li>`)
        .join("");
    }

    if (actionsNode) {
      actionsNode.innerHTML = [
        createCaseStudyAction(project.links.caseStudy),
        createLinkAction({
          label: "Live",
          href: project.links.demo,
          variant: "primary"
        }),
        createLinkAction({
          label: "GitHub",
          href: project.links.github,
          variant: "ghost",
          disabledLabel: "GitHub Soon"
        })
      ]
        .filter(Boolean)
        .join("");
    }

    triggerDeckPanelSwap(panel);

    document.dispatchEvent(
      new CustomEvent("commanddeck:change", {
        detail: { index: safeIndex, project }
      })
    );
  };

  nodes.forEach((node) => {
    node.addEventListener("click", () => {
      const id = node.getAttribute("data-project-id");
      const index = ordered.findIndex((project) => project.id === id);
      if (index >= 0) {
        setActive(index, false);
      }
    });
  });

  orbit.addEventListener("keydown", (event) => {
    const currentIndex = nodes.findIndex(
      (node) => node.getAttribute("aria-selected") === "true"
    );

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      setActive(currentIndex + 1, true);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive(currentIndex - 1, true);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      setActive(0, true);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      setActive(ordered.length - 1, true);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      const target = event.target;
      if (target instanceof HTMLElement && target.classList.contains("deck-node")) {
        event.preventDefault();
        target.click();
      }
    }
  });

  const firstFeatured = ordered.findIndex((project) => project.featured);
  const initialIndex = firstFeatured >= 0 ? firstFeatured : 0;
  setActive(initialIndex, false);
}

export function initNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
  const chapterAnchors = Array.from(document.querySelectorAll(".chapter-markers a"));
  const highlightAnchors = [...navAnchors, ...chapterAnchors];
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    navAnchors.forEach((anchor) => {
      anchor.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (sections.length === 0 || highlightAnchors.length === 0) {
    return;
  }

  const setActiveLink = () => {
    const current = window.scrollY + 160;
    let activeId = sections[0].id;

    sections.forEach((section) => {
      if (current >= section.offsetTop) {
        activeId = section.id;
      }
    });

    highlightAnchors.forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      const target = href.startsWith("#") ? href.slice(1) : "";
      anchor.classList.toggle("active", target === activeId);
    });
  };

  setActiveLink();
  window.addEventListener("scroll", setActiveLink, { passive: true });
}

export function initCarouselControls() {
  const rail = document.getElementById("project-carousel");
  if (!rail) {
    return;
  }

  rail.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) {
        return;
      }

      rail.scrollBy({ left: event.deltaY, behavior: "smooth" });
      event.preventDefault();
    },
    { passive: false }
  );

  rail.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      rail.scrollBy({ left: 300, behavior: "smooth" });
    }
    if (event.key === "ArrowLeft") {
      rail.scrollBy({ left: -300, behavior: "smooth" });
    }
  });
}

export function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimeout.id) {
    window.clearTimeout(toastTimeout.id);
  }

  toastTimeout.id = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

export function initCopyEmail(email) {
  const copyButton = document.getElementById("copy-email");
  if (!copyButton) {
    return;
  }

  const fallbackCopy = (text) => {
    const tmp = document.createElement("textarea");
    tmp.value = text;
    tmp.setAttribute("readonly", "");
    tmp.style.position = "absolute";
    tmp.style.left = "-9999px";
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand("copy");
    document.body.removeChild(tmp);
  };

  copyButton.addEventListener("click", async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        fallbackCopy(email);
      }
      showToast("Email copied to clipboard.");
    } catch (_error) {
      showToast("Unable to copy email. Use the mail button.");
    }
  });
}

export function setCurrentYear() {
  const yearNode = document.getElementById("year");
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}
