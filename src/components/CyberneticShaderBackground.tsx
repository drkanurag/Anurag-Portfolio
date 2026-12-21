import React, { useEffect, useRef } from 'react';

interface CyberneticShaderBackgroundProps {
  reducedMotion?: boolean;
  theme?: 'dark' | 'light';
}

export const CyberneticShaderBackground: React.FC<CyberneticShaderBackgroundProps> = ({
  reducedMotion = false,
  theme = 'dark',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Use lightweight CSS background in reduced motion or light mode
    if (reducedMotion || theme === 'light') return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Respect low-power devices (skip WebGL if very low CPU cores or memory hint)
    const nav = navigator as Navigator & { deviceMemory?: number };
    if ((nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) || (nav.deviceMemory && nav.deviceMemory <= 2)) {
      return;
    }

    let animId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let isContextLost = false;
    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;
    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    let vShader: WebGLShader | null = null;
    let fShader: WebGLShader | null = null;
    let prog: WebGLProgram | null = null;
    let buf: WebGLBuffer | null = null;

    const syncSize = () => {
      const w = Math.max(1, Math.min(container.clientWidth || 1280, 1920));
      const h = Math.max(1, Math.min(container.clientHeight || 720, 1080));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        if (gl) {
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
      }
    };

    const cleanupResources = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
      if (gl) {
        if (buf) {
          gl.deleteBuffer(buf);
          buf = null;
        }
        if (prog) {
          gl.deleteProgram(prog);
          prog = null;
        }
        if (vShader) {
          gl.deleteShader(vShader);
          vShader = null;
        }
        if (fShader) {
          gl.deleteShader(fShader);
          fShader = null;
        }
      }
    };

    const mouse = { x: 0.5, y: 0.5 };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = (event.clientX - rect.left) / rect.width;
        mouse.y = 1.0 - (event.clientY - rect.top) / rect.height;
      }
    };

    let uTime: WebGLUniformLocation | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;

    const initWebGL = (): boolean => {
      gl =
        (canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' }) as WebGL2RenderingContext | null) ||
        (canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' }) as WebGLRenderingContext | null);

      if (!gl) return false;

      const isWebGL2 =
        typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
      if (!isWebGL2) {
        gl.getExtension('OES_standard_derivatives');
      }

      const vs = isWebGL2
        ? `#version 300 es
in vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`
        : `attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

      // Fixed smoothstep edge order (edge0 < edge1) with 1.0 - smoothstep(...)
      const fs = isWebGL2
        ? `#version 300 es
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / max(min(u_resolution.x, u_resolution.y), 1.0);
  float t = u_time * 0.12;

  vec2 gridUV = uv * vec2(36.0, 22.0);
  vec2 grid = abs(fract(gridUV - 0.5) - 0.5) / max(fwidth(gridUV), vec2(0.001));
  float gridGlow = 1.0 - min(min(grid.x, grid.y), 1.0);

  float n = noise(p * 1.8 + vec2(t * 0.4, -t * 0.25));
  float energy = smoothstep(0.35, 0.78, n);

  float dist = length(p - vec2((u_mouse.x - 0.5) * 0.4, (u_mouse.y - 0.5) * 0.3 + 0.15));
  float vignette = 1.0 - smoothstep(0.25, 1.75, dist);

  vec3 base = vec3(0.025, 0.035, 0.068);
  vec3 cyan = vec3(0.0, 0.78, 0.90);
  vec3 indigo = vec3(0.32, 0.36, 0.78);

  vec3 col = base;
  col += cyan * (gridGlow * 0.09 * vignette);
  col += mix(cyan, indigo, 0.5 + 0.5 * sin(t + uv.x * 2.0)) * (energy * 0.14 * vignette);

  fragColor = vec4(col, 1.0);
}`
        : `precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
  vec2 p = (gl_FragCoord.xy * 2.0 - u_resolution.xy) / max(min(u_resolution.x, u_resolution.y), 1.0);
  float t = u_time * 0.12;
  float n = noise(p * 1.8 + vec2(t * 0.4, -t * 0.25));
  float energy = smoothstep(0.35, 0.78, n);
  float dist = length(p - vec2((u_mouse.x - 0.5) * 0.4, (u_mouse.y - 0.5) * 0.3 + 0.15));
  float vignette = 1.0 - smoothstep(0.25, 1.75, dist);
  vec3 base = vec3(0.025, 0.035, 0.068);
  vec3 cyan = vec3(0.0, 0.78, 0.90);
  vec3 indigo = vec3(0.32, 0.36, 0.78);
  vec3 col = base + mix(cyan, indigo, 0.5 + 0.5 * sin(t + uv.x * 2.0)) * (energy * 0.14 * vignette);
  gl_FragColor = vec4(col, 1.0);
}`;

      const compileShader = (type: number, src: string): WebGLShader | null => {
        if (!gl) return null;
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      vShader = compileShader(gl.VERTEX_SHADER, vs);
      fShader = compileShader(gl.FRAGMENT_SHADER, fs);
      if (!vShader || !fShader) {
        cleanupResources();
        return false;
      }

      prog = gl.createProgram();
      if (!prog) {
        cleanupResources();
        return false;
      }

      gl.attachShader(prog, vShader);
      gl.attachShader(prog, fShader);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        cleanupResources();
        return false;
      }

      gl.useProgram(prog);
      buf = gl.createBuffer();
      if (!buf) {
        cleanupResources();
        return false;
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW
      );

      const pos = gl.getAttribLocation(prog, 'a_position');
      if (pos >= 0) {
        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      }

      uTime = gl.getUniformLocation(prog, 'u_time');
      uRes = gl.getUniformLocation(prog, 'u_resolution');
      uMouse = gl.getUniformLocation(prog, 'u_mouse');
      syncSize();
      return true;
    };

    const startLoop = () => {
      if (animId || isContextLost || !isVisible || !isTabVisible || !gl) return;
      const render = (t: number) => {
        if (isContextLost || !isVisible || !isTabVisible || !gl) {
          animId = 0;
          return;
        }
        if (uTime) gl.uniform1f(uTime, t * 0.001);
        if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
        if (uMouse) gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        animId = requestAnimationFrame(render);
      };
      animId = requestAnimationFrame(render);
    };

    const stopLoop = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      isContextLost = false;
      if (initWebGL()) {
        startLoop();
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) startLoop();
          else stopLoop();
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);
    }

    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    canvas.addEventListener('webglcontextrestored', handleContextRestored, false);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const initialized = initWebGL();
    if (initialized) {
      startLoop();
    } else {
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    }

    return () => {
      cleanupResources();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion, theme]);

  if (reducedMotion || theme === 'light') {
    return (
      <div
        className="absolute inset-0 w-full h-full pointer-events-none bg-engineering-grid bg-[length:40px_40px] opacity-60"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-65 bg-engineering-grid bg-[length:40px_40px]"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};
