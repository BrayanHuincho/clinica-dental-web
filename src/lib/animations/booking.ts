/** Formulario de cita por pasos, con validación y transiciones entre pasos. */
import { gsap } from "./gsap";
import { qs, qsa } from "@/lib/utils/dom";

const DAY = new Intl.DateTimeFormat("es-PE", { weekday: "short" });
const LONG = new Intl.DateTimeFormat("es-PE", { weekday: "long", day: "numeric", month: "long" });

function nextWorkingDays(count: number): Date[] {
  const days: Date[] = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d)); // domingos cerrado
  }
  return days;
}

export function initBooking() {
  const form = qs<HTMLFormElement>("[data-booking]");
  if (!form) return;

  const steps = qsa("[data-step]", form);
  const indicators = qsa("[data-booking-indicator]");
  const prev = qs<HTMLButtonElement>("[data-prev]", form)!;
  const next = qs<HTMLButtonElement>("[data-next]", form)!;
  const error = qs("[data-booking-error]", form)!;
  const values: Record<string, string> = {};
  let current = 0;
  let busy = false;

  // Días disponibles (se generan en el navegador para que siempre sean actuales).
  const daysBox = qs("[data-days]", form);
  daysBox?.append(...nextWorkingDays(8).map((d) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.dataset.value = LONG.format(d);
    b.innerHTML = `<small>${DAY.format(d).replace(".", "")}</small><b>${d.getDate()}</b>`;
    return b;
  }));

  // Chips de selección única por grupo.
  qsa("[data-group]", form).forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = (e.target as HTMLElement).closest("button");
      if (!btn) return;
      qsa("button", group).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      values[group.dataset.group!] = btn.dataset.value ?? btn.textContent!.trim();
      gsap.fromTo(btn, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
      error.textContent = "";
    });
  });

  const validate = (): string | null => {
    if (current === 0 && !values.tratamiento) return "Elige una opción para continuar.";
    if (current === 1 && (!values.dia || !values.hora)) return "Elige un día y una hora.";
    if (current === 2) {
      let msg: string | null = null;
      qsa<HTMLInputElement>("input", steps[2]).forEach((input) => {
        const bad = !input.checkValidity();
        input.closest(".field")?.classList.toggle("is-error", bad);
        if (bad && !msg) msg = input.name === "tel" ? "Revisa tu número de celular (mínimo 9 dígitos)." : "Completa tus datos.";
      });
      return msg;
    }
    return null;
  };

  const go = (to: number) => {
    if (busy || to === current) return;
    busy = true;
    const dir = to > current ? 1 : -1;
    const from = steps[current];
    const target = steps[to];

    gsap.timeline({ onComplete: () => { busy = false; } })
      .to(from, { x: -40 * dir, opacity: 0, duration: 0.3, ease: "power2.in" })
      .add(() => {
        from.classList.remove("is-active");
        target.classList.add("is-active");
        current = to;
        indicators.forEach((li, i) => {
          li.classList.toggle("is-active", i === to);
          li.classList.toggle("is-done", i < to);
        });
        prev.style.visibility = to > 0 && to < 3 ? "visible" : "hidden";
        next.textContent = to === 2 ? "Confirmar cita" : "Continuar";
      })
      .fromTo(target, { x: 40 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" })
      .from(target.querySelectorAll("button, .field"), { y: 16, opacity: 0, stagger: 0.03, duration: 0.4 }, "<0.1");
  };

  const finish = () => {
    const data = new FormData(form);
    const name = String(data.get("nombre") ?? "").split(" ")[0];
    qs("[data-done-name]", form)!.textContent = name;
    qs("[data-done-summary]", form)!.textContent =
      `${values.tratamiento} el ${values.dia} a las ${values.hora}. Te escribiremos al ${data.get("tel")} para confirmar.`;
    gsap.to(qs(".nav", form) ?? next.parentElement, { opacity: 0, pointerEvents: "none", duration: 0.3 });
    go(3);
    const check = qsa<SVGGeometryElement>(".check circle, .check path", form);
    gsap.timeline({ delay: 0.5 })
      .fromTo(check[0], { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.8, ease: "power2.inOut" })
      .fromTo(check[1], { drawSVG: "0%" }, { drawSVG: "100%", duration: 0.5, ease: "power2.out" });
  };

  next.addEventListener("click", () => {
    const msg = validate();
    if (msg) {
      error.textContent = msg;
      gsap.fromTo(steps[current], { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      return;
    }
    if (current === 2) finish();
    else go(current + 1);
  });
  prev.addEventListener("click", () => { error.textContent = ""; go(current - 1); });
}
