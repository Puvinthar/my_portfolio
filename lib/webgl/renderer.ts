import { FRAGMENT_SHADER, VERTEX_SHADER } from "@/lib/webgl/shader";

export type BackgroundUniforms = {
  time: number;
  mouseX: number;
  mouseY: number;
  scroll: number;
  velocity: number;
  intensity: number;
  interact: number;
  calm: number;
};

export type BackgroundRenderer = {
  render(uniforms: BackgroundUniforms): void;
  resize(): void;
  setScale(scale: number): void;
  readonly scale: number;
  readonly lost: boolean;
  dispose(): void;
};

const MAX_DPR = 1.5;

const UNIFORM_NAMES = [
  "u_resolution",
  "u_time",
  "u_mouse",
  "u_scroll",
  "u_velocity",
  "u_bg",
  "u_start",
  "u_end",
  "u_intensity",
  "u_interact",
  "u_calm",
] as const;

type UniformName = (typeof UNIFORM_NAMES)[number];
type Program = {
  program: WebGLProgram;
  buffer: WebGLBuffer;
  locations: Record<UniformName, WebGLUniformLocation | null>;
};

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext): Program | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!vertex || !fragment || !program || !buffer) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  // One triangle that covers the whole viewport.
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.useProgram(program);
  const locations = Object.fromEntries(
    UNIFORM_NAMES.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<UniformName, WebGLUniformLocation | null>;

  return { program, buffer, locations };
}

export function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/**
 * Raw WebGL renderer for the background. Renders at a fraction of the CSS
 * size (`scale`) with the device pixel ratio capped, survives context loss,
 * and returns null when WebGL or the shaders are unavailable.
 */
export function createBackgroundRenderer(
  canvas: HTMLCanvasElement,
  initialScale: number,
): BackgroundRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  let current = createProgram(gl);
  if (!current) return null;

  // Read the six-digit hex tokens only when the palette changes.
  const root = document.documentElement;
  const applyPalette = () => {
    if (!current) return;
    const styles = getComputedStyle(root);
    const setColor = (location: WebGLUniformLocation | null, token: string) => {
      const rgb = parseInt(styles.getPropertyValue(token).trim().slice(1), 16);
      gl.uniform3f(location, (rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255);
    };
    setColor(current.locations.u_bg, "--bg");
    setColor(current.locations.u_start, "--glow-start");
    setColor(current.locations.u_end, "--glow-end");
  };
  const observer = new MutationObserver(applyPalette);
  observer.observe(root, { attributeFilter: ["data-theme"] });
  applyPalette();

  let scale = initialScale;
  let lost = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr * scale));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
  };

  const onLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    current = null;
  };

  const onRestored = () => {
    current = createProgram(gl);
    lost = current === null;
    applyPalette();
    resize();
  };

  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);
  resize();

  return {
    render(u) {
      if (!current || lost) return;
      const { locations } = current;
      gl.uniform2f(locations.u_resolution, canvas.width, canvas.height);
      gl.uniform1f(locations.u_time, u.time % 1000);
      gl.uniform2f(locations.u_mouse, u.mouseX, u.mouseY);
      gl.uniform1f(locations.u_scroll, u.scroll);
      gl.uniform1f(locations.u_velocity, u.velocity);
      gl.uniform1f(locations.u_intensity, u.intensity);
      gl.uniform1f(locations.u_interact, u.interact);
      gl.uniform1f(locations.u_calm, u.calm);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize,
    setScale(next) {
      scale = next;
      resize();
    },
    get scale() {
      return scale;
    },
    get lost() {
      return lost;
    },
    dispose() {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      // The context is left alive: a remount of the same canvas (React Strict
      // Mode, Fast Refresh) gets this context back from getContext().
      if (current) {
        gl.deleteBuffer(current.buffer);
        gl.deleteProgram(current.program);
      }
    },
  };
}
