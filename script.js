import { siteConfig } from "./data/site-config.js";
import { projects } from "./data/projects-data.js";
import {
  bindSiteConfig,
  initCarouselControls,
  initCopyEmail,
  initNavigation,
  renderCommandDeck,
  renderProjects,
  setCurrentYear
} from "./js/ui.js";
import {
  initCommandDeckMotion,
  initCursorGlow,
  initHeroParallax,
  initMagneticButtons,
  initPreloader,
  initRevealObserver,
  initScrollRail,
  initSplitHeadline,
  initTiltCards
} from "./js/animations.js";

document.documentElement.classList.add("js");
initPreloader();

document.addEventListener("DOMContentLoaded", () => {
  bindSiteConfig(siteConfig);
  renderProjects(projects);
  renderCommandDeck(projects);
  setCurrentYear();

  initNavigation();
  initCarouselControls();
  initCopyEmail(siteConfig.email);

  initSplitHeadline();
  initRevealObserver();
  initScrollRail();
  initHeroParallax();
  initTiltCards();
  initMagneticButtons();
  initCommandDeckMotion();
  initCursorGlow();
});
