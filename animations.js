const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

function motionAllowed() {
  return !reducedMotionQuery.matches;
}

export function initPreloader() {
  const preloader = document.getElementById("preloader");
  const meter = document.getElementById("preloader-meter");
  const valueNode = document.getElementById("preloader-value");

  if (!preloader || !meter || !valueNode) {
    return;
  }

  let value = 8;
  let finished = false;

  const paint = () => {
    meter.style.width = `${value}%`;
    valueNode.textContent = `${value}%`;
  };

  paint();

  const timer = window.setInterval(() => {
    if (finished) {
      return;
    }

    const step = value < 60 ? 7 : value < 85 ? 3 : 1;
    value = Math.min(92, value + step);
    paint();
  }, 70);

  const finish = () => {
    if (finished) {
      return;
    }

    finished = true;
    value = 100;
    paint();

    window.setTimeout(() => {
      preloader.classList.add("hidden");
      document.body.classList.add("ready");
      window.clearInterval(timer);
    }, 280);
  };

  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish, { once: true });
  }
}

export function initSplitHeadline() {
  if (!motionAllowed()) {
    return;
  }

  document.querySelectorAll("[data-split]").forEach((node) => {
    const text = node.textContent?.trim();
    if (!text) {
      return;
    }

    const words = text.split(" ");
    node.innerHTML = words
      .map(
        (word, index) =>
          `<span class="split-word" style="--word-index:${index}">${word}</span>`
      )
      .join(" ");
    node.classList.add("split-ready");
  });
}

export function initRevealObserver() {
  const items = document.querySelectorAll(".reveal");
  if (items.length === 0) {
    return;
  }

  if (!motionAllowed() || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("show"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("show");
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  items.forEach((item) => observer.observe(item));
}

export function initScrollRail() {
  const rail = document.getElementById("scroll-indicator");
  if (!rail) {
    return;
  }

  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max <= 0 ? 0 : Math.min(1, window.scrollY / max);
    rail.style.transform = `scaleY(${Math.max(progress, 0.02)})`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

export function initHeroParallax() {
  if (!motionAllowed()) {
    return;
  }

  const hero = document.querySelector(".hero");
  if (!hero) {
    return;
  }

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    hero.style.setProperty("--pointer-x", x.toFixed(4));
    hero.style.setProperty("--pointer-y", y.toFixed(4));
  });
}

export function initTiltCards() {
  if (!motionAllowed()) {
    return;
  }

  const tiltTargets = document.querySelectorAll(".hero-visual, .deck-panel, .deck-command-core");
  tiltTargets.forEach((card) => {
    const maxRotation = 7;

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - py) * (maxRotation * 2);
      const rotateY = (px - 0.5) * (maxRotation * 2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
  });
}

export function initMagneticButtons() {
  if (!motionAllowed()) {
    return;
  }

  document.querySelectorAll("[data-magnetic]").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      button.style.transform = `translate(${(x * 0.17).toFixed(2)}px, ${(
        y * 0.17
      ).toFixed(2)}px)`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.transform = "translate(0px, 0px)";
    });
  });
}

export function initCommandDeckMotion() {
  const orbit = document.getElementById("deck-orbit");
  const panel = document.getElementById("deck-panel");
  if (!orbit || !panel) {
    return;
  }

  const getNodes = () => Array.from(orbit.querySelectorAll(".deck-node"));
  const getActiveIndex = () =>
    getNodes().findIndex((node) => node.getAttribute("aria-selected") === "true");

  let timerId = null;

  const stopAutoAdvance = () => {
    orbit.classList.add("paused");
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  };

  const advance = () => {
    const nodes = getNodes();
    if (nodes.length < 2) {
      return;
    }

    const current = getActiveIndex();
    const next = current < 0 ? 0 : (current + 1) % nodes.length;
    const target = nodes[next];
    if (target) {
      target.click();
    }
  };

  const startAutoAdvance = () => {
    if (!motionAllowed()) {
      return;
    }

    const nodes = getNodes();
    if (nodes.length < 2) {
      return;
    }

    stopAutoAdvance();
    orbit.classList.remove("paused");
    timerId = window.setInterval(advance, 6000);
  };

  orbit.addEventListener("pointerenter", stopAutoAdvance);
  orbit.addEventListener("pointerleave", startAutoAdvance);

  orbit.addEventListener("focusin", stopAutoAdvance);
  orbit.addEventListener("focusout", (event) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !orbit.contains(nextTarget)) {
      startAutoAdvance();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoAdvance();
      return;
    }
    startAutoAdvance();
  });

  document.addEventListener("commanddeck:change", () => {
    panel.classList.remove("deck-updated");
    void panel.offsetWidth;
    panel.classList.add("deck-updated");
  });

  startAutoAdvance();
}

export function initCursorGlow() {
  const glow = document.getElementById("cursor-glow");
  if (!glow) {
    return;
  }

  const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!pointerFine || !motionAllowed()) {
    glow.hidden = true;
    return;
  }

  const setPoint = (x, y) => {
    glow.style.setProperty("--cursor-x", `${x}px`);
    glow.style.setProperty("--cursor-y", `${y}px`);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      setPoint(event.clientX, event.clientY);
      glow.classList.add("visible");
    },
    { passive: true }
  );

  window.addEventListener("pointerdown", () => {
    glow.classList.add("pressed");
  });

  window.addEventListener("pointerup", () => {
    glow.classList.remove("pressed");
  });

  window.addEventListener("pointerleave", () => {
    glow.classList.remove("visible");
  });
}
