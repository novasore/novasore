/**
 * Fondo animado del hero del inicio: resplandor azul de la marca y una
 * aurora de cintas anchas y difusas que ondulan muy despacio, como seda.
 * Efecto propio en WebGL1, sin librerías.
 *
 * - Se carga diferido desde Hero.astro (después del primer pintado).
 * - Con `prefers-reduced-motion` se dibuja un solo fotograma, sin animación.
 * - Sin WebGL no se monta: queda el fondo estático de CSS (mismo halo).
 * - El canvas solo cubre la parte del hero por encima de los botones; todo
 *   se funde a negro entre el subtítulo y los botones.
 * - Rendimiento: resolución interna reducida (el efecto es difuso), 30 fps
 *   como máximo, pausa fuera de pantalla y sin lecturas de layout por cuadro.
 * - La cuadrícula que se ilumina con el cursor es CSS (Hero.astro).
 */

export const auroraConfig = {
  /**
   * Resplandor base: los colores de bg-hero.svg (#133DB4 → #1B56FD →
   * transparente), más abajo y más ancho que el original. Los mismos
   * valores generan el fondo estático de CSS (Hero.astro).
   */
  glow: {
    center: "#133db4",
    mid: "#1b56fd",
    /** Centro vertical, en fracción del alto del hero (25–30 %). */
    y: 0.27,
    /** Radios de la elipse, en fracción del ancho y del alto del hero. */
    rx: 0.75,
    ry: 0.6,
    /** Paradas: [posición (0–1), opacidad] después del color central. */
    stops: [
      [0.25, 0.85],
      [0.5, 0.45],
      [0.78, 0.14],
      [1, 0],
    ] as [number, number][],
    opacity: 0.6,
  },
  /** Cintas de aurora. */
  ribbons: {
    count: 3,
    /** Inclinación en grados (sube hacia la derecha). */
    angle: 20,
    /** Opacidad de las cintas (0.30–0.40): acompañan al titular. */
    opacity: 0.36,
    /** Ancho (difuminado) y separación, en fracción del alto del hero. */
    width: 0.085,
    spacing: 0.1,
    /** Amplitud de la ondulación, en fracción del alto del hero. */
    amplitude: 0.045,
    /** Longitud de onda de la ondulación, en fracción del ancho. */
    wavelength: 0.9,
    /** Segundos de un ciclo completo de ondulación (15–20 s). */
    cycle: 18,
    /** Las cintas se desvanecen hacia los lados (fracción del ancho):
        no llegan a la altura del menú. */
    length: 0.32,
    /** Colores: tono principal, bordes (índigo) y crestas (toque de cian). */
    color: "#1b56fd",
    edge: "#133db4",
    crest: "#24bcfd",
    crestAmount: 0.3,
  },
  /**
   * Foco: las cintas se centran en el titular (entre el badge y el
   * subtítulo), nunca detrás del menú.
   */
  focusSelector: ".hero__title",
  /** Luz más baja del titular hacia abajo (0.35 = 35 % menos). Las
      alturas las mide Hero.astro (--hero-dim-start/end). */
  lowerDim: 0.35,
  /** Dithering casi invisible para evitar bandas en monitores de 8 bits. */
  dither: 1.5,
  /** Resolución interna del canvas respecto a su tamaño en CSS. */
  renderScale: { desktop: 0.55, mobile: 0.4 },
  maxFps: 30,
} as const;

const VERT = /* glsl */ `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision mediump float;
uniform vec2 uRes;      // canvas (px internos)
uniform vec2 uCss;      // canvas (px CSS)
uniform float uPhase;   // fase del ciclo (radianes)
uniform vec4 uGlow;     // cx, cy, rx, ry (px CSS)
uniform vec4 uStopPos;  // posiciones de las paradas
uniform vec4 uStopA;    // opacidades de las paradas
uniform float uGlowOpacity;
uniform vec2 uFocus;    // centro de las cintas (px CSS)
uniform vec4 uRib;      // cantidad, ángulo (rad), ancho, separación (px)
uniform vec4 uRib2;     // amplitud (px), frecuencia (rad/px), longitud (px), opacidad
uniform float uCrest, uDither;
uniform vec3 uDim;      // inicio, fin (px CSS) y cantidad de la atenuación inferior
uniform vec3 cCenter, cMid, cRib, cEdge, cCrest;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Opacidad del halo: interpolación lineal entre paradas (igual que CSS)
float glowAlpha(float r) {
  if (r < uStopPos.x) return mix(1.0, uStopA.x, r / uStopPos.x); // continuo desde el centro
  if (r < uStopPos.y) return mix(uStopA.x, uStopA.y, (r - uStopPos.x) / (uStopPos.y - uStopPos.x));
  if (r < uStopPos.z) return mix(uStopA.y, uStopA.z, (r - uStopPos.y) / (uStopPos.z - uStopPos.y));
  if (r < uStopPos.w) return mix(uStopA.z, uStopA.w, (r - uStopPos.z) / (uStopPos.w - uStopPos.z));
  return 0.0;
}

void main() {
  // Píxel en coordenadas CSS, y hacia abajo desde el borde superior
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) * (uCss / uRes);

  // --- Halo base ---
  float r = length((px - uGlow.xy) / uGlow.zw);
  vec3 halo = r < uStopPos.x ? mix(cCenter, cMid, r / uStopPos.x) : cMid;
  vec3 col = halo * glowAlpha(r) * uGlowOpacity;

  // --- Cintas de aurora ---
  vec2 d = px - uFocus;
  float ca = cos(uRib.y), sa = sin(uRib.y);
  float u = d.x * ca + d.y * sa;  // a lo largo de la cinta
  float v = -d.x * sa + d.y * ca; // a través de la cinta
  float lenFade = exp(-pow(u / uRib2.z, 2.0));
  vec3 rib = vec3(0.0);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    if (fi >= uRib.x) break;
    float off = (fi - (uRib.x - 1.0) * 0.5) * uRib.w;
    // Onda casi estacionaria: la forma cambia en el sitio, sin "correr"
    float center = off
      + uRib2.x * sin(u * uRib2.y + fi * 2.1) * cos(uPhase + fi * 1.7)
      + uRib2.x * 0.5 * sin(u * uRib2.y * 0.47 + fi) * sin(uPhase + fi * 0.9);
    float w = uRib.z * (0.85 + 0.15 * sin(u * uRib2.y * 0.6 + uPhase + fi));
    float x = (v - center) / w;
    float band = exp(-x * x);
    float crest = exp(-pow((v - center + w * 0.35) / (w * 0.3), 2.0));
    vec3 c = mix(cEdge, cRib, smoothstep(0.15, 0.75, band)) + cCrest * crest * band * uCrest;
    rib += c * band;
  }
  col += rib * lenFade * uRib2.w;

  // Luz más baja del titular hacia abajo (la parte alta queda igual)
  col *= 1.0 - uDim.z * smoothstep(uDim.x, uDim.y, px.y);

  // Dithering (±1 nivel de 8 bits): sin bandas en el degradado ni en el
  // fundido a negro (que es una máscara CSS del canvas, ver Hero.astro)
  col += (hash(gl_FragCoord.xy) - 0.5) * uDither / 255.0;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`;

const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) ?? "shader");
  }
  return s;
}

function program(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!;
  const v = compile(gl, gl.VERTEX_SHADER, vs);
  const f = compile(gl, gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, v);
  gl.attachShader(p, f);
  gl.linkProgram(p);
  gl.deleteShader(v);
  gl.deleteShader(f);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) ?? "program");
  }
  return p;
}

/**
 * Monta el efecto en `canvas` (hijo de `hero`). Con `still`, dibuja un
 * solo fotograma (movimiento reducido). Devuelve una función que lo
 * detiene y libera WebGL, o `null` si no hay WebGL.
 */
export function mountAurora(
  hero: HTMLElement,
  canvas: HTMLCanvasElement,
  { still = false } = {},
): (() => void) | null {
  const cfg = auroraConfig;
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  let prog: WebGLProgram;
  try {
    prog = program(gl, VERT, FRAG);
  } catch (error) {
    console.warn("[hero] WebGL no disponible:", error);
    return null;
  }

  const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const scale = coarse ? cfg.renderScale.mobile : cfg.renderScale.desktop;
  const minFrame = 1000 / cfg.maxFps - 2;

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const loc = (name: string) => gl.getUniformLocation(prog, name);
  const uRes = loc("uRes");
  const uCss = loc("uCss");
  const uPhase = loc("uPhase");
  const uGlow = loc("uGlow");
  const uFocus = loc("uFocus");
  const uDim = loc("uDim");
  const uRib = loc("uRib");
  const uRib2 = loc("uRib2");

  // Uniformes fijos
  const { glow, ribbons } = cfg;
  const [s0, s1, s2, s3] = glow.stops;
  gl.uniform4f(loc("uStopPos"), s0[0], s1[0], s2[0], s3[0]);
  gl.uniform4f(loc("uStopA"), s0[1], s1[1], s2[1], s3[1]);
  gl.uniform1f(loc("uGlowOpacity"), glow.opacity);
  gl.uniform1f(loc("uCrest"), ribbons.crestAmount);
  gl.uniform1f(loc("uDither"), cfg.dither);
  gl.uniform3fv(loc("cCenter"), hexToRgb(glow.center));
  gl.uniform3fv(loc("cMid"), hexToRgb(glow.mid));
  gl.uniform3fv(loc("cRib"), hexToRgb(ribbons.color));
  gl.uniform3fv(loc("cEdge"), hexToRgb(ribbons.edge));
  gl.uniform3fv(loc("cCrest"), hexToRgb(ribbons.crest));

  let phase = 0;
  let last = 0;
  let frame = 0;
  let visible = true;
  let destroyed = false;

  const draw = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uPhase, phase);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  /** Única lectura de layout: al montar y cuando cambia el tamaño. */
  const measure = () => {
    const rect = hero.getBoundingClientRect();
    const rel = (el: Element | null, f: (r: DOMRect) => number, fallback: number) =>
      el ? f(el.getBoundingClientRect()) - rect.top : fallback;
    // Medidas del fundido que pone Hero.astro (su ResizeObserver corre antes)
    const css = (k: string, fallback: number) => parseFloat(hero.style.getPropertyValue(k)) || fallback;
    // El canvas termina donde la máscara llega a negro (bajo los botones)
    const fadeEnd = css("--hero-scrim-end", rect.height * 0.62);
    const dimStart = css("--hero-dim-start", rect.height * 0.25);
    const dimEnd = css("--hero-dim-end", rect.height * 0.32);
    const focusY = rel(
      hero.querySelector(cfg.focusSelector),
      (r) => r.top + r.height / 2,
      rect.height * 0.3,
    );

    const w = Math.max(1, rect.width);
    const h = Math.max(1, Math.ceil(fadeEnd));
    canvas.style.height = `${h}px`;
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));

    const H = rect.height;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uCss, w, h);
    gl.uniform4f(uGlow, w / 2, H * glow.y, w * glow.rx, H * glow.ry);
    gl.uniform2f(uFocus, w / 2, focusY);
    gl.uniform3f(uDim, dimStart, dimEnd, cfg.lowerDim);
    gl.uniform4f(
      uRib,
      ribbons.count,
      (-ribbons.angle * Math.PI) / 180, // y hacia abajo: negativo sube a la derecha
      H * ribbons.width,
      H * ribbons.spacing,
    );
    gl.uniform4f(
      uRib2,
      H * ribbons.amplitude,
      (2 * Math.PI) / (w * ribbons.wavelength),
      w * ribbons.length,
      ribbons.opacity,
    );
    // Al cambiar el tamaño del canvas se borra: redibujar ya
    draw();
  };

  const render = (now: number) => {
    frame = 0;
    if (destroyed) return;
    if (!last || now - last >= minFrame) {
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      phase = (phase + (dt * 2 * Math.PI) / ribbons.cycle) % (2 * Math.PI);
      draw();
    }
    if (visible && !document.hidden) frame = requestAnimationFrame(render);
  };

  const start = () => {
    if (still || frame || destroyed || !visible || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(render);
  };
  const stop = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };

  const onVisibility = () => (document.hidden ? stop() : start());
  const ro = new ResizeObserver(() => measure());
  ro.observe(hero);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  if (!still) {
    io.observe(hero);
    document.addEventListener("visibilitychange", onVisibility);
  }

  const onLost = (e: Event) => {
    e.preventDefault();
    destroy();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  measure();
  start();
  hero.classList.add("hero--fx");

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    stop();
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onLost);
    hero.classList.remove("hero--fx");
    if (!gl!.isContextLost()) {
      gl!.deleteBuffer(quad);
      gl!.deleteProgram(prog);
      gl!.getExtension("WEBGL_lose_context")?.loseContext();
    }
  }

  return destroy;
}
