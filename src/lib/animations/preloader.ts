import { gsap } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

/** Preloader (~1.4 s): el logo entra con rebote, las letras suben y el telón azul se levanta. */
export function runPreloader(reduce: boolean, onReveal?: () => void): Promise<void> {
  const loader = qs("[data-loader]");
  const icon = qs("[data-loader-icon]");
  const letters = qsa("[data-loader-letter]");
  const tag = qs("[data-loader-tag]");

  const finish = () => {
    loader?.remove();
    document.body.classList.remove("is-loading");
  };

  if (!loader || !icon || reduce) {
    finish();
    onReveal?.();
    return Promise.resolve();
  }

  // Espera a las fuentes (con tope) para que SplitText mida bien después.
  const fonts = Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => { finish(); resolve(); } });
    tl.from(icon, { scale: 0, rotate: -25, duration: 0.7, ease: "back.out(2)" })
      .from(letters, { yPercent: 110, stagger: 0.06, duration: 0.6, ease: "power4.out" }, 0.2)
      .from(tag, { y: 12, opacity: 0, duration: 0.5 }, 0.45)
      .add(() => { tl.pause(); fonts.then(() => tl.resume()); })
      .to([icon, ...letters, tag], { y: -30, opacity: 0, stagger: 0.03, duration: 0.35, ease: "power2.in" }, "+=0.25")
      .to(loader, { yPercent: -100, borderBottomLeftRadius: "50% 12%", borderBottomRightRadius: "50% 12%", duration: 0.8, ease: "power4.inOut" }, "-=0.1")
      // La página empieza a animarse cuando el telón ya va subiendo: se ve la entrada, no la página quieta.
      .add(() => onReveal?.(), "<0.2");
  });
}
