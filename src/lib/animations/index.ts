import { gsap, ScrollTrigger } from "./gsap";
import { initTheme } from "./theme";
import { runPreloader } from "./preloader";
import { initSmoothScroll } from "./smooth-scroll";
import { initNav } from "./nav";
import { playHeroIntro, initTitleReveals, initCounters, initReveals } from "./text";
import { initTreatments, initAbout, initBenefits, initTeam, initBaFacts, initProcess, initWhitening, initPricing, initMap, initFooter } from "./sections";
import { initBeforeAfter, initReviews, initFaq } from "./interactions";
import { initBooking } from "./booking";

/** Ejecuta cada módulo aislado: si uno falla, el resto de la página sigue funcionando. */
function safe(name: string, fn: () => void) {
  try { fn(); } catch (err) { console.error(`[animations] ${name}`, err); }
}

export async function initApp() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  safe("theme", initTheme);
  // La entrada del hero arranca mientras el telón del preloader sube,
  // así nunca se ve la página quieta antes de animarse.
  await runPreloader(reduce, () => safe("hero", () => { if (!reduce && !window.matchMedia("(pointer: coarse)").matches) playHeroIntro(); }));

  const lenis = initSmoothScroll(reduce);
  safe("nav", () => initNav(lenis));

  const mm = gsap.matchMedia();
  safe("titles", initTitleReveals);
  safe("counters", initCounters);
  safe("benefits", initBenefits);
  safe("reveals", initReveals);
  safe("about", initAbout);
  safe("treatments", () => initTreatments(mm));
  safe("process", () => initProcess(mm));
  safe("whitening", initWhitening);
  safe("team", initTeam);
  safe("baFacts", initBaFacts);
  safe("pricing", initPricing);
  safe("map", initMap);
  safe("footer", initFooter);
  safe("beforeAfter", initBeforeAfter);
  safe("reviews", initReviews);
  safe("faq", initFaq);
  safe("booking", initBooking);

  ScrollTrigger.refresh();
}
