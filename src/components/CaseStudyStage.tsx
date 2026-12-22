import { createSignal, onSettled, Show } from "solid-js";

export interface CaseStudyStageProps {
  image?: string;
  srcSet?: string;
  width?: number;
  height?: number;
  alt: string;
  client: string;
  projectType: string;
  year: string;
  stack: string;
  accentColor?: string;
  enable3D?: boolean;
}

const VERT = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_hover;
uniform float u_mode;
uniform vec3 u_accent;

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_res, vec2(1.0));
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float d = length(p - m);

  float sheenAxis = dot(p - m, normalize(vec2(0.7, 0.7)));
  float sheen = exp(-sheenAxis * sheenAxis * 18.0) * exp(-d * d * 2.2) * (0.28 + u_hover * 0.42);

  float ringR = exp(-abs(d - 0.16) * 55.0);
  float ringG = exp(-abs(d - 0.166) * 55.0);
  float ringB = exp(-abs(d - 0.172) * 55.0);
  vec3 chroma = vec3(ringR, ringG, ringB) * (0.14 + u_hover * 0.35);

  vec2 gUV = uv * vec2(12.0 * aspect, 12.0);
  vec2 gLine = abs(fract(gUV - 0.5) - 0.5) / fwidth(gUV);
  float grid = 1.0 - min(min(gLine.x, gLine.y), 1.0);

  float cx = exp(-abs(p.x - m.x) * 140.0) * smoothstep(0.32, 0.0, d);
  float cy = exp(-abs(p.y - m.y) * 140.0) * smoothstep(0.32, 0.0, d);

  float gridStrength = mix(0.08, 0.24, u_mode);
  vec3 col = vec3(0.0);
  col += vec3(1.0) * sheen * (1.0 - u_mode * 0.55);
  col += vec3(0.92) * grid * gridStrength;
  col += chroma * (1.0 - u_mode * 0.6);
  col += u_accent * ((cx + cy) * (0.35 + u_hover * 0.45) + exp(-d * d * 12.0) * 0.16 * u_hover);

  float scan = smoothstep(0.985, 1.0, sin(uv.y * 6.0 - u_time * 1.1));
  col += u_accent * scan * u_mode * 0.35;

  float alpha = clamp(length(col) * 0.95, 0.0, 0.85);
  outColor = vec4(col, alpha);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || "#E60000").replace("#", "").trim();
  if (clean.length === 3) {
    return [
      parseInt(clean[0] + clean[0], 16) / 255,
      parseInt(clean[1] + clean[1], 16) / 255,
      parseInt(clean[2] + clean[2], 16) / 255,
    ];
  }
  if (clean.length >= 6) {
    return [
      parseInt(clean.slice(0, 2), 16) / 255,
      parseInt(clean.slice(2, 4), 16) / 255,
      parseInt(clean.slice(4, 6), 16) / 255,
    ];
  }
  return [0.9, 0.0, 0.0];
}

export default function CaseStudyStage(props: CaseStudyStageProps) {
  let stageEl: HTMLDivElement | undefined;
  let canvasEl: HTMLCanvasElement | undefined;
  let plateEl: HTMLDivElement | undefined;

  const [mode, setMode] = createSignal<"stage" | "blueprint">("stage");
  const [hudAngles, setHudAngles] = createSignal({ rx: "0.0", ry: "0.0" });

  const state = {
    mx: 0.5,
    my: 0.5,
    tmx: 0.5,
    tmy: 0.5,
    hover: 0,
    tHover: 0,
    modeVal: 0,
    tModeVal: 0,
    visible: true,
  };

  let requestFrameRender: (() => void) | undefined;

  const switchMode = (next: "stage" | "blueprint") => {
    setMode(next);
    state.tModeVal = next === "blueprint" ? 1 : 0;
    requestFrameRender?.();
  };

  const accent = () => props.accentColor ?? "#E60000";
  const enable3D = () => props.enable3D ?? true;

  onSettled(() => {
    if (!stageEl || !canvasEl) return;
    const container = stageEl;
    const canvas = canvasEl;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    });

    let prog: WebGLProgram | null = null;
    let vs: WebGLShader | null = null;
    let fs: WebGLShader | null = null;
    let buf: WebGLBuffer | null = null;
    let posLoc = -1;
    let uRes: WebGLUniformLocation | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uHover: WebGLUniformLocation | null = null;
    let uMode: WebGLUniformLocation | null = null;
    let uAccent: WebGLUniformLocation | null = null;

    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type);
        if (!s) return null;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          gl.deleteShader(s);
          return null;
        }
        return s;
      };
      vs = compile(gl.VERTEX_SHADER, VERT);
      fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (vs && fs) {
        prog = gl.createProgram();
        if (prog) {
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(
              gl.ARRAY_BUFFER,
              new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
              gl.STATIC_DRAW
            );
            posLoc = gl.getAttribLocation(prog, "a_pos");
            uRes = gl.getUniformLocation(prog, "u_res");
            uTime = gl.getUniformLocation(prog, "u_time");
            uMouse = gl.getUniformLocation(prog, "u_mouse");
            uHover = gl.getUniformLocation(prog, "u_hover");
            uMode = gl.getUniformLocation(prog, "u_mode");
            uAccent = gl.getUniformLocation(prog, "u_accent");
          } else {
            prog = null;
          }
        }
      }
    }

    const accentRGB = hexToRgb(accent());

    const resize = () => {
      if (!gl) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.floor(rect.width * dpr));
      const h = Math.max(2, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      requestFrameRender?.();
    });
    ro.observe(container);

    let raf = 0;
    let running = false;
    const start = performance.now();

    const draw = (now: number) => {
      if (plateEl) {
        if (enable3D() && !reducedMotion && state.modeVal < 0.85) {
          const weight = 1 - state.modeVal;
          const rotY = (state.mx - 0.5) * 11 * state.hover * weight;
          const rotX = -(state.my - 0.5) * 9 * state.hover * weight;
          const scale = 1 - 0.02 * (1 - state.modeVal) + 0.015 * state.hover * weight;
          plateEl.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
        } else {
          plateEl.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)";
        }
      }

      if (gl && prog && buf) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.useProgram(prog);
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, reducedMotion ? 1.0 : (now - start) / 1000);
        gl.uniform2f(uMouse, state.mx, 1.0 - state.my);
        gl.uniform1f(uHover, state.hover);
        gl.uniform1f(uMode, state.modeVal);
        gl.uniform3f(uAccent, accentRGB[0], accentRGB[1], accentRGB[2]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };

    const tick = (now: number) => {
      running = false;
      state.mx += (state.tmx - state.mx) * 0.1;
      state.my += (state.tmy - state.my) * 0.1;
      state.hover += (state.tHover - state.hover) * 0.1;
      state.modeVal += (state.tModeVal - state.modeVal) * 0.14;

      draw(now);

      const settled =
        Math.abs(state.tmx - state.mx) < 0.001 &&
        Math.abs(state.tmy - state.my) < 0.001 &&
        Math.abs(state.tHover - state.hover) < 0.005 &&
        Math.abs(state.tModeVal - state.modeVal) < 0.005;

      const needsLoop = state.tModeVal > 0.5 || state.tHover > 0.01 || !settled;
      if (!reducedMotion && state.visible && needsLoop) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    requestFrameRender = () => {
      if (reducedMotion) {
        state.modeVal = state.tModeVal;
        draw(performance.now());
        return;
      }
      if (!running && state.visible) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        state.visible = entries[0]?.isIntersecting ?? true;
        if (state.visible && !reducedMotion && (state.tModeVal > 0.5 || state.tHover > 0.01)) {
          requestFrameRender?.();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Paint initial frame immediately
    draw(performance.now());

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      if (gl) {
        if (buf) gl.deleteBuffer(buf);
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        if (prog) gl.deleteProgram(prog);
      }
    };
  });

  const onPointerMove = (e: PointerEvent) => {
    if (!stageEl) return;
    const r = stageEl.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    const nx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    state.tmx = nx;
    state.tmy = ny;
    state.tHover = 1;
    setHudAngles({
      rx: (-(ny - 0.5) * 9).toFixed(1),
      ry: ((nx - 0.5) * 11).toFixed(1),
    });
    requestFrameRender?.();
  };

  const onPointerLeave = () => {
    state.tmx = 0.5;
    state.tmy = 0.5;
    state.tHover = 0;
    setHudAngles({ rx: "0.0", ry: "0.0" });
    requestFrameRender?.();
  };

  return (
    <div
      ref={stageEl}
      class="cs-stage"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div
        ref={plateEl}
        class={["cs-plate", { "is-blueprint": mode() === "blueprint" }]}
      >
        <Show
          when={props.image}
          fallback={
            <div class="cs-fallback meta">CASE STUDY VISUAL PLATE</div>
          }
        >
          <img
            src={props.image}
            srcset={props.srcSet}
            sizes="(max-width: 809px) calc(100vw - 32px), (max-width: 1199px) calc(100vw - 64px), 1200px"
            alt={props.alt}
            width={props.width || 1600}
            height={props.height || 1000}
            decoding="async"
            class={["cs-img", { "is-blueprint": mode() === "blueprint" }]}
          />
        </Show>
        <canvas ref={canvasEl} class="cs-canvas" aria-hidden="true" />
      </div>

      <div class="cs-hud-top">
        <div class="cs-badge meta">
          <span
            class="cs-dot"
            style={{ "background-color": accent() }}
            aria-hidden="true"
          />
          <span>{props.client}</span>
          <span class="cs-sep" aria-hidden="true">//</span>
          <span class="cs-year">{props.year}</span>
        </div>

        <div class="cs-switch" role="group" aria-label="Stage view mode">
          <button
            type="button"
            class={["cs-mode-btn meta", { on: mode() === "stage" }]}
            aria-pressed={mode() === "stage" ? "true" : "false"}
            onClick={() => switchMode("stage")}
          >
            3D Stage
          </button>
          <button
            type="button"
            class={["cs-mode-btn meta", { on: mode() === "blueprint" }]}
            aria-pressed={mode() === "blueprint" ? "true" : "false"}
            onClick={() => switchMode("blueprint")}
          >
            Blueprint
          </button>
        </div>
      </div>

      <div class="cs-hud-bottom meta">
        <span class="cs-stack">{props.stack}</span>
        <span class="cs-readout">
          {mode() === "stage"
            ? `TILT [${hudAngles().rx}°, ${hudAngles().ry}°]`
            : "ORTHOGRAPHIC PLATE // 1:1"}
        </span>
      </div>
    </div>
  );
}
