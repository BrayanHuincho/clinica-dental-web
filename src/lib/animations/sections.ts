/**
 * Animaciones ligadas al scroll por sección.
 * Se usa gsap.matchMedia para tener versiones distintas en escritorio y móvil,
 * y para limpiar todo automáticamente al cambiar de breakpoint.
 */
import { gsap } from "./gsap";
import { MQ, qs, qsa } from "@/lib/utils/dom";

/** Tarjetas de tratamientos: entran escalonadas al aparecer. */
export function initTreatments(_mm?: gsap.MatchMedia) {
  const cards = qsa("[data-treat-item]");
  if (!cards.length) return;
  gsap.from(cards, {
    y: 60, opacity: 0, stagger: 0.1, duration: 1.1,
    scrollTrigger: { trigger: "[data-treat]", start: "top 85%", once: true },
  });
}

/** "Sobre nosotros": la foto se revela, la tarjeta de la directora sube y las cifras entran escalonadas. */
export function initAbout() {
  const root = qs("[data-about]");
  if (!root) return;
  const photo = qs("[data-about-photo]", root);
  const img = qs("[data-about-img]", root);

  gsap.timeline({ scrollTrigger: { trigger: root, start: "top 75%", once: true } })
    .from(photo, { clipPath: "inset(12% 8% 12% 8% round 28px)", duration: 1.4, ease: "expo.out" })
    .from(qsa("[data-about-badge], [data-about-doc]", root), { y: 24, opacity: 0, stagger: 0.12, duration: 0.9 }, 0.5);
  if (img) gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(qsa("[data-about-stat]", root), { y: 30, opacity: 0, stagger: 0.08, duration: 0.9, scrollTrigger: { trigger: root, start: "40% 80%", once: true } });
}

export function initProcess(mm: gsap.MatchMedia) {
  const section = qs("[data-process]");
  const track = qs("[data-process-track]");
  const line = qs<SVGPathElement>("[data-process-line]");
  if (!section || !track) return;
  const steps = qsa("[data-process-step]", section);

  mm.add(MQ.desktop, () => {
    const distance = () => track.scrollWidth - window.innerWidth;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => `+=${distance()}`, invalidateOnRefresh: true },
    });
    tl.to(track, { x: () => -distance() }, 0);
    if (line) tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%" }, 0);

    // Cada tarjeta entra según su posición dentro del scroll horizontal.
    steps.forEach((step) => {
      gsap.from(step, {
        yPercent: 30, rotate: 4, opacity: 0, ease: "power2.out",
        scrollTrigger: { trigger: step, containerAnimation: tl, start: "left 95%", end: "left 55%", scrub: true },
      });
    });
  });

  mm.add(MQ.mobile, () => {
    steps.forEach((step) => gsap.from(step, { y: 60, opacity: 0, scrollTrigger: { trigger: step, start: "top 85%", once: true } }));
  });
}

/** Sesión de blanqueamiento: cada momento entra en orden, como una línea de tiempo. */
export function initWhitening() {
  const root = qs("[data-session]");
  if (!root) return;
  gsap.from(qsa("[data-session-step]", root), {
    x: 40, opacity: 0, stagger: 0.14, duration: 1,
    scrollTrigger: { trigger: root, start: "top 70%", once: true },
  });
}

/** Equipo: las fotos se revelan de abajo hacia arriba, una tras otra (sin mover la imagen después). */
export function initTeam() {
  const docs = qsa("[data-doc]");
  if (!docs.length) return;
  gsap.from(docs, {
    clipPath: "inset(100% 0% 0% 0% round 26px)", stagger: 0.12, duration: 1.3, ease: "expo.inOut",
    scrollTrigger: { trigger: docs[0], start: "top 85%", once: true },
  });
  gsap.from(docs.map((d) => d.querySelector(".info")), {
    y: 30, opacity: 0, stagger: 0.12, duration: 0.9, delay: 0.6,
    scrollTrigger: { trigger: docs[0], start: "top 85%", once: true },
  });
}

/** Antes y después: los datos entran escalonados. */
export function initBaFacts() {
  const facts = qsa("[data-ba-fact]");
  if (!facts.length) return;
  gsap.from(facts, { y: 24, opacity: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: facts[0], start: "top 88%", once: true } });
}

export function initPricing() {
  const grid = qs("[data-pricing]");
  if (!grid) return;
  gsap.from(grid.children, {
    y: 120, rotate: (i: number) => (i - 1) * 4, opacity: 0, stagger: 0.12, duration: 1.3,
    scrollTrigger: { trigger: grid, start: "top 80%", once: true },
  });
}

export function initMap() {
  const map = qs("[data-map]");
  const pin = qs("[data-map-pin]");
  const shadow = qs("[data-map-shadow]");
  const route = qs("[data-map-route]");
  if (!map || !pin || !shadow) return;

  gsap.timeline({ scrollTrigger: { trigger: map, start: "top 70%", once: true } })
    .from(map, { scale: 0.94, opacity: 0, duration: 1.2 })
    .from(pin, { y: -260, duration: 1.2, ease: "bounce.out" }, 0.3)
    .from(shadow, { scale: 0, transformOrigin: "50% 50%", duration: 1.2, ease: "bounce.out" }, 0.3);

  if (route) gsap.to(route, { strokeDashoffset: -110, duration: 2, ease: "none", repeat: -1 });
}

export function initFooter() {
  const letters = qsa("[data-footer] .big span");
  if (!letters.length) return;
  gsap.from(letters, {
    yPercent: 110, stagger: 0.06, duration: 1.4,
    scrollTrigger: { trigger: "[data-footer]", start: "top 60%", once: true },
  });
}

/** Franja de beneficios: cada ítem entra con su ícono girando levemente. */
export function initBenefits() {
  const items = qsa("[data-benefit]");
  if (!items.length) return;
  gsap.timeline({ scrollTrigger: { trigger: "[data-benefits]", start: "top 92%", once: true } })
    .from(items, { y: 30, opacity: 0, stagger: 0.08, duration: 0.9 })
    .from(items.map((i) => i.querySelector("span")), { scale: 0.5, rotate: -25, stagger: 0.08, duration: 0.9, ease: "back.out(2)" }, 0.1);
}
