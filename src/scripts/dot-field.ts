/*
 * Cuadrícula de puntos (hero y CTA final) que se comporta como un fluido (humo o
 * tinta en agua), dibujado con puntos de distintos tamaños:
 * - el puntero pinta una banda gruesa de luz a lo largo de su recorrido y
 *   empuja al fluido en la dirección en que se mueve;
 * - el fluido sigue moviéndose un momento, se enrosca, choca con los
 *   bordes de su sección y la luz se disuelve abriéndose como humo;
 * - la pantalla se comporta como gelatina: el fluido arrastra a los
 *   puntos y un resorte los devuelve a su sitio con un pequeño rebote;
 * - clic: un anillo pequeño de puntos que se abre y se apaga.
 * En pantallas táctiles, tocar abre el mismo anillo y deslizar el dedo
 * (también al hacer scroll) deja la estela, sin bloquear el desplazamiento.
 * Es una simulación de fluidos estable (advección, presión y vorticidad)
 * con una celda por punto. Solo se calcula mientras queda movimiento. Con
 * movimiento reducido quedan los puntos tenues.
 */

export function initDotField(canvas: HTMLCanvasElement, hero: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const GAP = 13; // separación entre puntos (px)
    const BASE_R = 1; // radio en reposo
    const MAX_R = GAP * 0.36; // radio con la luz al máximo (casi se tocan)
    const BASE_A = 0.16; // opacidad en reposo
    const FORCE = 0.2; // cuánto empuja el puntero al fluido
    const MAX_VEL = 1.2; // velocidad máxima del fluido (celdas por cuadro)
    const DYE_KEEP = 0.962; // la luz se conserva este tanto por cuadro
    const DYE_SPREAD = 0.004; // la luz se abre como humo al apagarse
    const VEL_KEEP = 0.975; // el movimiento se conserva este tanto por cuadro
    const CURL = 0.32; // cuánto se enrosca el fluido
    const ITERS = 16; // pasadas del cálculo de presión
    const PUSH = 0.08; // cuánto arrastra el fluido a los puntos (gelatina)
    const HOME = 0.14; // resorte que los devuelve a su sitio
    const DAMP = 0.8; // amortiguación: algo de rebote, como gelatina
    const MAX_SHIFT = GAP * 0.35; // desplazamiento máximo (sin abrir huecos)
    const FOLLOW = 0.22; // qué tan rápido el efecto alcanza al mouse (por cuadro)
    const RING_MS = 450; // duración del anillo del clic
    const RING_R = 70; // radio final del anillo (px)

    const interactive = !matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let offX = 0;
    let u = new Float32Array(0); // velocidad horizontal (celdas por cuadro)
    let v = new Float32Array(0); // velocidad vertical
    let u2 = new Float32Array(0);
    let v2 = new Float32Array(0);
    let dye = new Float32Array(0); // luz (0–1)
    let dye2 = new Float32Array(0);
    let p = new Float32Array(0); // presión
    let p2 = new Float32Array(0);
    let div = new Float32Array(0);
    let curl = new Float32Array(0);
    let ox = new Float32Array(0); // desplazamiento de cada punto (px)
    let oy = new Float32Array(0);
    let pvx = new Float32Array(0);
    let pvy = new Float32Array(0);
    const rings: { x: number; y: number; t: number }[] = [];
    let lastX = NaN;
    let lastY = NaN;
    let lastT = 0;
    let targetX = NaN; // posición real del mouse
    let targetY = NaN;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
      offX = (w - (cols - 1) * GAP) / 2;
      const n = cols * rows;
      u = new Float32Array(n);
      v = new Float32Array(n);
      u2 = new Float32Array(n);
      v2 = new Float32Array(n);
      dye = new Float32Array(n);
      dye2 = new Float32Array(n);
      p = new Float32Array(n);
      p2 = new Float32Array(n);
      div = new Float32Array(n);
      curl = new Float32Array(n);
      ox = new Float32Array(n);
      oy = new Float32Array(n);
      pvx = new Float32Array(n);
      pvy = new Float32Array(n);
      draw(performance.now());
    };

    // Valor interpolado de un campo en una posición (en celdas)
    const sample = (f: Float32Array, x: number, y: number) => {
      x = Math.max(0, Math.min(cols - 1.001, x));
      y = Math.max(0, Math.min(rows - 1.001, y));
      const c = Math.floor(x);
      const r = Math.floor(y);
      const ax = x - c;
      const ay = y - r;
      const j = r * cols + c;
      return (f[j] * (1 - ax) + f[j + 1] * ax) * (1 - ay) + (f[j + cols] * (1 - ax) + f[j + cols + 1] * ax) * ay;
    };

    // Cada celda toma el valor de donde viene el fluido
    const advect = (src: Float32Array, dst: Float32Array, keep: number, dt: number) => {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          dst[i] = sample(src, c - u[i] * dt, r - v[i] * dt) * keep;
        }
      }
    };

    // Pinta luz y empuja al fluido alrededor de un punto (px)
    const splat = (px: number, py: number, du: number, dv: number, radius: number, amount: number, grow = 0) => {
      const cx = (px - offX) / GAP;
      const cy = (py - GAP / 2) / GAP;
      const rc = radius / GAP;
      const reach = rc * 1.5;
      const c0 = Math.max(0, Math.floor(cx - reach));
      const c1 = Math.min(cols - 1, Math.ceil(cx + reach));
      const r0 = Math.max(0, Math.floor(cy - reach));
      const r1 = Math.min(rows - 1, Math.ceil(cy + reach));
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const d2 = ((c - cx) ** 2 + (r - cy) ** 2) / (rc * rc);
          if (d2 > 2.25) continue;
          const k = Math.exp(-d2 * 1.6);
          const i = r * cols + c;
          // Banda pareja: la luz no depende de la rapidez del puntero
          // Perfil redondeado (más luz en el centro): al apagarse, la parte
          // encendida se angosta, así la estela se afina como un cometa
          dye[i] = Math.min(1.2, Math.max(dye[i], k * amount) + k * grow);
          u[i] += du * k;
          v[i] += dv * k;
        }
      }
    };

    const step = (dt: number) => {
      const n = cols * rows;
      // 1. Vorticidad: refuerza los remolinos para que el fluido se enrosque
      for (let r = 1; r < rows - 1; r++) {
        for (let c = 1; c < cols - 1; c++) {
          const i = r * cols + c;
          curl[i] = (v[i + 1] - v[i - 1] - (u[i + cols] - u[i - cols])) * 0.5;
        }
      }
      for (let r = 2; r < rows - 2; r++) {
        for (let c = 2; c < cols - 2; c++) {
          const i = r * cols + c;
          const gx = (Math.abs(curl[i + 1]) - Math.abs(curl[i - 1])) * 0.5;
          const gy = (Math.abs(curl[i + cols]) - Math.abs(curl[i - cols])) * 0.5;
          const len = Math.hypot(gx, gy) + 1e-5;
          u[i] += (gy / len) * curl[i] * CURL * dt;
          v[i] -= (gx / len) * curl[i] * CURL * dt;
        }
      }

      // 2. El fluido se arrastra a sí mismo y se va calmando
      const vk = Math.pow(VEL_KEEP, dt);
      advect(u, u2, vk, dt);
      advect(v, v2, vk, dt);
      [u, u2] = [u2, u];
      [v, v2] = [v2, v];

      // 3. Presión: el fluido no se comprime, así que se aparta y gira
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const uR = c < cols - 1 ? u[i + 1] : -u[i];
          const uL = c > 0 ? u[i - 1] : -u[i];
          const vD = r < rows - 1 ? v[i + cols] : -v[i];
          const vU = r > 0 ? v[i - cols] : -v[i];
          div[i] = (uR - uL + vD - vU) * 0.5;
          p[i] *= 0.8;
        }
      }
      for (let k = 0; k < ITERS; k++) {
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c;
            const pL = c > 0 ? p[i - 1] : p[i];
            const pR = c < cols - 1 ? p[i + 1] : p[i];
            const pU = r > 0 ? p[i - cols] : p[i];
            const pD = r < rows - 1 ? p[i + cols] : p[i];
            p2[i] = (pL + pR + pU + pD - div[i]) * 0.25;
          }
        }
        [p, p2] = [p2, p];
      }
      let maxVel = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const pL = c > 0 ? p[i - 1] : p[i];
          const pR = c < cols - 1 ? p[i + 1] : p[i];
          const pU = r > 0 ? p[i - cols] : p[i];
          const pD = r < rows - 1 ? p[i + cols] : p[i];
          let uu = u[i] - (pR - pL) * 0.5;
          let vv = v[i] - (pD - pU) * 0.5;
          // Bordes: el fluido choca y no los atraviesa
          if (c === 0 || c === cols - 1) uu = 0;
          if (r === 0 || r === rows - 1) vv = 0;
          const m = Math.hypot(uu, vv);
          if (m > MAX_VEL) {
            uu *= MAX_VEL / m;
            vv *= MAX_VEL / m;
          }
          u[i] = uu;
          v[i] = vv;
          if (m > maxVel) maxVel = m;
        }
      }

      // 4. La luz viaja con el fluido, se abre un poco y se apaga
      advect(dye, dye2, Math.pow(DYE_KEEP, dt), dt);
      let maxDye = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const l = c > 0 ? dye2[i - 1] : dye2[i];
          const rr = c < cols - 1 ? dye2[i + 1] : dye2[i];
          const up = r > 0 ? dye2[i - cols] : dye2[i];
          const dn = r < rows - 1 ? dye2[i + cols] : dye2[i];
          let d = dye2[i] * (1 - DYE_SPREAD) + (l + rr + up + dn) * 0.25 * DYE_SPREAD;
          if (d < 0.004) d = 0;
          dye[i] = d;
          if (d > maxDye) maxDye = d;
        }
      }

      // 5. Gelatina: el fluido arrastra a los puntos y un resorte los
      // devuelve a su sitio con un pequeño rebote
      let wobble = 0;
      const damp = Math.pow(DAMP, dt);
      for (let i = 0; i < n; i++) {
        pvx[i] = (pvx[i] + (u[i] * GAP * PUSH - ox[i] * HOME) * dt) * damp;
        pvy[i] = (pvy[i] + (v[i] * GAP * PUSH - oy[i] * HOME) * dt) * damp;
        ox[i] = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, ox[i] + pvx[i] * dt));
        oy[i] = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, oy[i] + pvy[i] * dt));
        const m = Math.abs(ox[i]) + Math.abs(oy[i]) + Math.abs(pvx[i]) + Math.abs(pvy[i]);
        if (m < 0.02) ox[i] = oy[i] = pvx[i] = pvy[i] = 0;
        else if (m > wobble) wobble = m;
      }

      if (maxDye === 0 && maxVel < 0.01 && wobble === 0) {
        u.fill(0);
        v.fill(0);
        p.fill(0);
        return false;
      }
      return n > 0;
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      while (rings.length && now - rings[0].t > RING_MS) rings.shift();
      for (let r = 0; r < rows; r++) {
        const y = r * GAP + GAP / 2;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = offX + c * GAP + ox[i];
          const yy = y + oy[i];
          let e = dye[i];
          for (const ring of rings) {
            const k = (now - ring.t) / RING_MS;
            const rad = RING_R * (1 - (1 - k) * (1 - k));
            const d = Math.abs(Math.hypot(x - ring.x, yy - ring.y) - rad);
            if (d < GAP * 1.5) e += (1 - d / (GAP * 1.5)) * (1 - k) * 0.9;
          }
          // Bordes de la banda suaves: los puntos van de grandes a pequeños
          const t = Math.max(0, Math.min(1, (e - 0.07) / 0.6));
          const s = t * t * (3 - 2 * t);
          const rad = BASE_R + (MAX_R - BASE_R) * s;
          ctx.fillStyle = `rgb(${50 + 50 * s} ${110 + 100 * s} 255 / ${BASE_A + (1 - BASE_A) * Math.min(1, s * 1.3)})`;
          ctx.beginPath();
          ctx.arc(x, yy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    // Pinta el tramo que recorrió el punto que sigue al mouse
    const paint = (x: number, y: number) => {
      const mx = x - lastX;
      const my = y - lastY;
      const dist = Math.hypot(mx, my);
      // Mancha redonda y pequeña un poco por delante del puntero, como si
      // la empujara; cuanto más rápido, algo más adelantada
      if (dist > 0.5) {
        const dx = mx / dist;
        const dy = my / dist;
        const sp = Math.min(dist, 60);
        const ahead = 8 + sp * 0.45; // cuánto se adelanta (px)
        const radius = 40 + sp * 0.3; // tamaño: crece con la rapidez (px)
        const steps = Math.max(1, Math.ceil(dist / (GAP * 0.6)));
        const du = (dx * sp * FORCE) / GAP / steps;
        const dv = (dy * sp * FORCE) / GAP / steps;
        for (let s = 1; s <= steps; s++) {
          const k = s / steps;
          // Cola de cometa: dentro del tramo, lo más atrás es más fino y
          // tenue; la cabeza (al final del tramo) es la más ancha. Lento,
          // la luz se va sumando y la mancha crece poco a poco.
          const tail = 0.3 + 0.7 * k;
          splat(lastX + mx * k + dx * ahead, lastY + my * k + dy * ahead, du, dv, radius * tail, 1.05 * k * Math.min(1, sp / 25), sp < 25 ? 0.12 : 0);
        }
      }
      lastX = x;
      lastY = y;
    };

    const frame = (now: number) => {
      const dt = lastT ? Math.min(2, Math.max(0.5, (now - lastT) / 16.67)) : 1;
      lastT = now;
      // El efecto sigue a un punto que persigue al mouse con suavidad (como
      // el anillo de un cursor personalizado): las curvas quedan fluidas
      let following = false;
      if (!Number.isNaN(lastX) && !Number.isNaN(targetX)) {
        const gap = Math.hypot(targetX - lastX, targetY - lastY);
        if (gap > 0.3) {
          const a = 1 - Math.pow(1 - FOLLOW, dt);
          paint(lastX + (targetX - lastX) * a, lastY + (targetY - lastY) * a);
          following = true;
        }
      }
      const active = step(dt) || rings.length > 0 || following;
      draw(now);
      if (active) requestAnimationFrame(frame);
      else {
        running = false;
        lastT = 0;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(frame);
      }
    };

    resize();
    new ResizeObserver(resize).observe(canvas);

    if (interactive) {
      const local = (cx: number, cy: number) => {
        const rect = canvas.getBoundingClientRect();
        return { x: cx - rect.left, y: cy - rect.top };
      };

      const follow = (x: number, y: number) => {
        targetX = x;
        targetY = y;
        if (Number.isNaN(lastX)) {
          lastX = x;
          lastY = y;
        }
        kick();
      };

      const release = () => {
        lastX = lastY = NaN;
        targetX = targetY = NaN;
      };

      // Clic o toque: anillo pequeño de puntos alrededor del punto
      const burst = (x: number, y: number) => {
        // Luz en el punto y un empujón hacia afuera: los puntos se abren
        // en onda y vuelven con el rebote de la gelatina
        splat(x, y, 0, 0, 50, 1.35);
        const cx = (x - offX) / GAP;
        const cy = (y - GAP / 2) / GAP;
        const rc = 70 / GAP;
        for (let r = Math.max(0, Math.floor(cy - rc)); r <= Math.min(rows - 1, Math.ceil(cy + rc)); r++) {
          for (let c = Math.max(0, Math.floor(cx - rc)); c <= Math.min(cols - 1, Math.ceil(cx + rc)); c++) {
            const ddx = c - cx;
            const ddy = r - cy;
            const d = Math.hypot(ddx, ddy);
            if (d > 0.01 && d < rc) {
              const f = 2 * Math.sin((d / rc) * Math.PI);
              pvx[r * cols + c] += (ddx / d) * f;
              pvy[r * cols + c] += (ddy / d) * f;
            }
          }
        }
        rings.push({ x, y, t: performance.now() });
        if (rings.length > 6) rings.shift();
        kick();
      };

      // Mouse y lápiz
      hero.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const { x, y } = local(e.clientX, e.clientY);
        follow(x, y);
      });
      hero.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "touch") release();
      });
      hero.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") return;
        const { x, y } = local(e.clientX, e.clientY);
        burst(x, y);
      });

      // Dedo: eventos táctiles pasivos, que siguen llegando durante el
      // scroll (los de puntero se cancelan en cuanto la página se desplaza)
      hero.addEventListener(
        "touchstart",
        (e) => {
          const t = e.touches[0];
          if (!t) return;
          const { x, y } = local(t.clientX, t.clientY);
          release();
          burst(x, y);
          follow(x, y);
        },
        { passive: true },
      );
      hero.addEventListener(
        "touchmove",
        (e) => {
          const t = e.touches[0];
          if (!t) return;
          const { x, y } = local(t.clientX, t.clientY);
          follow(x, y);
        },
        { passive: true },
      );
      hero.addEventListener("touchend", (e) => {
        if (e.touches.length === 0) release();
      });
      hero.addEventListener("touchcancel", release);
    }
  }
}
