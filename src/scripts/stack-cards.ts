/**
 * Apilado de tarjetas al hacer scroll (estilos en src/styles/stack.css).
 * Se ejecuta una sola vez aunque lo importen varias secciones.
 *
 * Para cada lista [data-stack] mide, al cargar y al cambiar de tamaño (nunca
 * por frame), dónde se fija cada tarjeta y en qué tramo de scroll la
 * siguiente la cubre: de que la siguiente empieza a taparla a que se fija en
 * su sitio. Si las tarjetas no son sticky (móvil con .stack--from-md o
 * movimiento reducido) no hace nada.
 */
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const sda = CSS.supports("animation-timeline: view()");

function setup(list: HTMLElement) {
  const items = [...list.querySelectorAll<HTMLElement>(":scope > .stack__item")];
  const cards = items.map((li) => li.querySelector<HTMLElement>(".stack__card")!);
  let observers: IntersectionObserver[] = [];

  const reset = () => {
    for (const io of observers) io.disconnect();
    observers = [];
    list.classList.remove("is-stack-sda", "is-stack-io");
    for (const card of cards) card.classList.remove("is-covered");
  };

  const measure = () => {
    const sticky =
      !reduced.matches &&
      items.length > 1 &&
      getComputedStyle(items[0]).position === "sticky";
    if (!sticky) {
      reset();
      return;
    }

    const vh = window.innerHeight;
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
    const tops = items.map((li) => parseFloat(getComputedStyle(li).top) || 0);
    const heights = items.map((li) => li.offsetHeight);
    // Posición natural (sin sticky) de cada tarjeta dentro de la lista
    const offsets: number[] = [];
    heights.reduce((acc, h, i) => ((offsets[i] = acc), acc + h + gap), 0);

    if (sda) {
      // "cover 0" = el borde superior de la lista toca el fondo de la pantalla
      for (let i = 0; i < items.length - 1; i++) {
        const start = offsets[i] + gap - tops[i] + vh;
        const end = Math.max(start + 1, offsets[i + 1] - tops[i + 1] + vh);
        cards[i].style.setProperty("--stack-start", `${start}px`);
        cards[i].style.setProperty("--stack-end", `${end}px`);
      }
      list.classList.add("is-stack-sda");
      return;
    }

    for (const io of observers) io.disconnect();
    observers = [];
    for (let i = 0; i < items.length - 1; i++) {
      // Franja superior de la pantalla hasta la mitad de la tarjeta i:
      // cuando la siguiente entra en ella, la tarjeta i queda cubierta.
      const limit = tops[i] + heights[i] / 2;
      const io = new IntersectionObserver(
        ([entry]) => {
          cards[i].classList.toggle("is-covered", entry.boundingClientRect.top < limit);
        },
        { rootMargin: `0px 0px ${-(vh - limit)}px 0px` },
      );
      io.observe(items[i + 1]);
      observers.push(io);
    }
    list.classList.add("is-stack-io");
  };

  measure();
  let frame = 0;
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(measure);
  };
  new ResizeObserver(schedule).observe(list);
  window.addEventListener("resize", schedule, { passive: true });
  reduced.addEventListener("change", schedule);
}

document.querySelectorAll<HTMLElement>("[data-stack]").forEach(setup);

export {};
