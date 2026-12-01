import { gsap, ScrollTrigger, SplitText } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Entrada del hero: el título sube palabra por palabra desde una máscara. */
export function playHeroIntro() {
  const title = qs("[data-hero-title]");
  const visual = qs("[data-hero-visual]");
  const tl = gsap.timeline();

  if (title) {
    const split = SplitText.create(title, { type: "lines,words", mask: "lines", linesClass: "split-line" });
    tl.from(split.words, { yPercent: 110, rotate: 4, stagger: 0.06, duration: 1.3 }, 0);
  }
  tl.from(qsa("[data-hero-fade]"), { y: 30, opacity: 0, stagger: 0.1, duration: 1 }, 0.4);
  const photo = visual?.querySelector<HTMLElement>(".photo, [class*='photo']") ?? null;
  const img = qs("[data-hero-img]");
  if (photo) {
    tl.fromTo(photo, { clipPath: "inset(14% 10% 14% 10% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.6, ease: "expo.inOut" }, 0);
  }
  if (img) {
    tl.fromTo(img, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.1);
    // Parallax suave de la foto al hacer scroll.
    gsap.to(img, { yPercent: -12, ease: "none", scrollTrigger: { trigger: visual, start: "top top", end: "bottom top", scrub: true } });
  }
  tl.from(qsa("[data-hero-card]"), { y: 40, opacity: 0, scale: 0.9, stagger: 0.15, duration: 1, ease: "back.out(1.6)" }, 1);
  return tl;
}

/** Títulos de sección: las líneas se revelan al entrar en pantalla. */
export function initTitleReveals() {
  qsa("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          stagger: 0.1,
          duration: 1.2,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }),
    });
  });
}

/** Números que cuentan desde 0 cuando aparecen. */
export function initCounters() {
  qsa("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target,
      duration: 2.2,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString("es-PE") + suffix; },
    });
  });
}

/** Elementos que suben con fundido, agrupados para no crear un trigger por cada uno. */
export function initReveals() {
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 88%",
    once: true,
    onEnter: (els) => gsap.from(els, { y: 80, opacity: 0, stagger: 0.12, duration: 1.2 }),
  });
}
