/** Componentes interactivos: comparador, tilt, galería Flip, carrusel, FAQ. */
import { Draggable, Flip, gsap, ScrollTrigger } from "./gsap";
import { MQ, matches, qs, qsa } from "@/lib/utils/dom";

export function initBeforeAfter() {
  const frame = qs("[data-ba]");
  const handle = qs("[data-ba-handle]");
  if (!frame || !handle) return;

  const state = { pos: 50 };
  const render = () => {
    frame.style.setProperty("--pos", `${state.pos}%`);
    handle.setAttribute("aria-valuenow", String(Math.round(state.pos)));
  };
  const fromPointer = (clientX: number) => {
    const r = frame.getBoundingClientRect();
    state.pos = gsap.utils.clamp(0, 100, ((clientX - r.left) / r.width) * 100);
    render();
  };

  // Un "proxy" invisible recibe el arrastre; el frame completo actúa de disparador.
  Draggable.create(document.createElement("div"), {
    trigger: frame,
    type: "x",
    onPress(e: PointerEvent) { gsap.killTweensOf(state); fromPointer(e.clientX); },
    onDrag() { fromPointer(this.pointerX); },
  });

  handle.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    state.pos = gsap.utils.clamp(0, 100, state.pos + (e.key === "ArrowLeft" ? -5 : 5));
    render();
  });

  // Interruptor Antes / Ver ambos / Después: mueve el divisor con animación.
  const switches = qsa<HTMLButtonElement>("[data-ba-set]");
  switches.forEach((btn) => btn.addEventListener("click", () => {
    switches.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    gsap.to(state, { pos: Number(btn.dataset.baSet), duration: 0.9, ease: "power3.inOut", onUpdate: render, overwrite: true });
  }));

  // Pista de uso: el divisor se mueve solo una vez al aparecer.
  gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 65%", once: true }, onUpdate: render })
    .to(state, { pos: 22, duration: 0.9, ease: "power3.inOut" })
    .to(state, { pos: 78, duration: 1.1, ease: "power3.inOut" })
    .to(state, { pos: 50, duration: 0.8, ease: "power3.inOut" });
}

export function initTilt() {
  if (!matches(MQ.finePointer)) return;
  qsa("[data-tilt]").forEach((card) => {
    const rx = gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3" });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 16);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 16);
    });
    card.addEventListener("pointerleave", () => { rx(0); ry(0); });
  });
}

export function initGallery() {
  const root = qs("[data-gallery]");
  if (!root) return;
  const buttons = qsa<HTMLButtonElement>("[data-filter]", root);
  const items = qsa("[data-gallery-item]", root);

  ScrollTrigger.batch(items, {
    start: "top 90%", once: true,
    onEnter: (els) => gsap.from(els, { y: 60, opacity: 0, scale: 0.95, stagger: 0.08, duration: 1.1 }),
  });

  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    buttons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });

    const state = Flip.getState(items);
    items.forEach((it) => it.classList.toggle("is-hidden", filter !== "all" && it.dataset.cat !== filter));
    Flip.from(state, {
      duration: 0.8, ease: "power3.inOut", absolute: true, scale: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.7, duration: 0.4 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  }));
}

/** Testimonios: dos filas en movimiento continuo y opuesto. Se frenan al pasar el mouse y aceleran con el scroll. */
export function initReviews() {
  const root = qs("[data-reviews]");
  if (!root) return;

  const loops = qsa("[data-review-row]", root).map((row) => {
    const track = qs("[data-review-track]", row)!;
    const dir = Number(row.dataset.dir) || 1;
    // La pista está duplicada: moverla la mitad de su ancho da un loop perfecto.
    const loop = gsap.fromTo(track,
      { xPercent: dir === 1 ? 0 : -50 },
      { xPercent: dir === 1 ? -50 : 0, duration: 55, ease: "none", repeat: -1 });
    row.addEventListener("pointerenter", () => gsap.to(loop, { timeScale: 0, duration: 0.6 }));
    row.addEventListener("pointerleave", () => gsap.to(loop, { timeScale: 1, duration: 0.6 }));
    return loop;
  });

  // Empujón de velocidad al hacer scroll.
  ScrollTrigger.create({
    trigger: root, start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const boost = gsap.utils.clamp(1, 4, 1 + Math.abs(self.getVelocity()) / 600);
      loops.forEach((l) => { if (l.timeScale() > 0) gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => { gsap.to(l, { timeScale: 1, duration: 1 }); } }); });
    },
  });

  gsap.from(qsa("[data-review-row]", root), { x: (i: number) => (i ? -120 : 120), opacity: 0, duration: 1.4, stagger: 0.15, scrollTrigger: { trigger: root, start: "top 80%", once: true } });
}

export function initFaq() {
  const items = qsa<HTMLDetailsElement>("[data-faq]");
  items.forEach((d) => {
    const summary = qs("summary", d);
    const body = qs(".body", d);
    if (!summary || !body) return;

    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, duration: 0.5, ease: "power3.inOut", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "height" }); } });
      } else {
        items.forEach((other) => { if (other !== d && other.open) qs("summary", other)?.click(); });
        d.open = true;
        gsap.fromTo(body, { height: 0 }, { height: "auto", duration: 0.6, ease: "power3.out" });
        gsap.from(qs("p", body), { y: 14, opacity: 0, duration: 0.6, delay: 0.1 });
      }
    });
  });
}
