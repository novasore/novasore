/**
 * Flow Border (.btn-flow, estilos en global.css): velocidad uniforme.
 *
 * El conic-gradient gira a velocidad ANGULAR constante; en una píldora eso
 * hace que el destello vaya rápido por las rectas y lento por las curvas.
 * Aquí se reparten 48 puntos a la MISMA distancia sobre el contorno de la
 * píldora (rectas + semicírculos de radio = alto / 2), se calcula el ángulo
 * de cada uno desde el centro del botón y se usan como keyframes de
 * `--flow-angle` repartidos por igual en el tiempo (lineal entre ellos):
 * el destello recorre el borde a velocidad lineal constante.
 *
 * - Web Animations API sobre ::before (borde), ::after (halo) y la luz
 *   interior (.btn-flow__inner::before), las tres en sincronía.
 * - ResizeObserver: se recalcula si el botón cambia de tamaño.
 * - Hover/focus: la vuelta se acelera cambiando playbackRate con suavidad.
 * - Sin JS (o sin soporte) queda la animación CSS lineal original.
 * - Con movimiento reducido no se anima (CSS deja el borde fijo).
 */

const DURATION = 3500; // ms por vuelta (igual que la animación CSS)
const HOVER_RATE = 3.5 / 1.5; // vuelta de ~1.5 s en hover, como antes
const RAMP = 0.35; // s que tarda en acelerar / frenar
const POINTS = 48;
/** Centro del destello dentro del conic-gradient (#cfe0ff a 326°). */
const ARC_CENTER = 326;

/** Ángulos (°, crecientes) de `--flow-angle` para recorrer la píldora a ritmo constante. */
function pillAngles(w: number, h: number): number[] {
  const r = h / 2;
  const straight = Math.max(0, w - h);
  const perimeter = 2 * straight + 2 * Math.PI * r;
  const cx = w / 2;
  const cy = h / 2;

  const pointAt = (s: number): [number, number] => {
    if (s < straight) return [r + s, 0]; // recta superior →
    s -= straight;
    if (s < Math.PI * r) {
      const a = s / r; // semicírculo derecho (de arriba a abajo)
      return [w - r + r * Math.sin(a), r - r * Math.cos(a)];
    }
    s -= Math.PI * r;
    if (s < straight) return [w - r - s, h]; // recta inferior ←
    s -= straight;
    const a = s / r; // semicírculo izquierdo (de abajo a arriba)
    return [r - r * Math.sin(a), r + r * Math.cos(a)];
  };

  const angles: number[] = [];
  let prev = 0;
  for (let i = 0; i <= POINTS; i++) {
    const [x, y] = pointAt(((i % POINTS) / POINTS) * perimeter);
    // Ángulo del conic-gradient: 0° arriba, sentido horario
    let deg = (Math.atan2(x - cx, -(y - cy)) * 180) / Math.PI;
    // El punto más brillante del degradado está a ARC_CENTER grados de "from"
    deg -= ARC_CENTER;
    if (i === 0) deg = ((deg % 360) + 360) % 360;
    else while (deg < prev) deg += 360; // siempre creciente
    angles.push(deg);
    prev = deg;
  }
  // Cierre exacto: el último es el primero + una vuelta
  angles[POINTS] = angles[0] + 360;
  return angles;
}

function setup(btn: HTMLElement) {
  let animations: Animation[] = [];
  let rate = 1;
  let target = 1;
  let raf = 0;
  let last = 0;

  const build = () => {
    const w = btn.offsetWidth;
    const h = btn.offsetHeight;
    if (!w || !h) return;
    const time = animations[0]?.currentTime ?? 0;
    for (const a of animations) a.cancel();
    const keyframes = pillAngles(w, h).map((deg) => ({ "--flow-angle": `${deg}deg` }));
    const inner = btn.querySelector<HTMLElement>(".btn-flow__inner");
    const targets: [HTMLElement, string][] = [
      [btn, "::before"],
      [btn, "::after"],
      ...(inner ? ([[inner, "::before"]] as [HTMLElement, string][]) : []),
    ];
    const next = targets.map(([el, pseudoElement]) => {
      const a = el.animate(keyframes, {
        duration: DURATION,
        iterations: Infinity,
        easing: "linear",
        pseudoElement,
      });
      a.currentTime = time;
      a.playbackRate = rate;
      return a;
    });
    // Navegadores que no animan pseudo-elementos: se queda la animación CSS
    if ((next[0].effect as KeyframeEffect | null)?.pseudoElement !== "::before") {
      for (const a of next) a.cancel();
      animations = [];
      return;
    }
    animations = next;
    btn.classList.add("is-flow-js"); // apaga la animación CSS lineal
  };

  const step = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    rate += (target - rate) * (1 - Math.exp(-dt / (RAMP / 3)));
    if (Math.abs(target - rate) < 0.005) rate = target;
    for (const a of animations) a.updatePlaybackRate(rate);
    raf = rate === target ? 0 : requestAnimationFrame(step);
  };
  const go = (to: number) => {
    target = to;
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(step);
    }
  };

  build();
  new ResizeObserver(build).observe(btn);
  btn.addEventListener("pointerenter", () => go(HOVER_RATE));
  btn.addEventListener("pointerleave", () => {
    if (document.activeElement !== btn) go(1);
  });
  btn.addEventListener("focus", () => go(HOVER_RATE));
  btn.addEventListener("blur", () => {
    if (!btn.matches(":hover")) go(1);
  });
}

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supported =
  CSS.supports("color", "rgb(from red r g b)") && // mismo @supports que el CSS
  "animate" in Element.prototype;

if (!reduced && supported) {
  document.querySelectorAll<HTMLElement>(".btn-flow").forEach(setup);
}
