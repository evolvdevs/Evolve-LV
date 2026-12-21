'use client';

import { useEffect, useRef, useState } from 'react';
import { HERO_FRAG, HERO_VERT } from '@/lib/heroShader';

/**
 * Cinematic hero background: a WebGL2 fragment shader drawing slow-moving folds of
 * deep-blue light on black. Falls back to a static CSS composition when WebGL2 is
 * unavailable. With prefers-reduced-motion it draws a single still frame.
 * It pauses while off screen or when the tab is hidden.
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2', {
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };

    const vs = compile(gl.VERTEX_SHADER, HERO_VERT);
    const fs = compile(gl.FRAGMENT_SHADER, HERO_FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMobile = gl.getUniformLocation(program, 'uMobile');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let running = false;
    let onScreen = true;
    let last = 0;
    const start = performance.now();
    const STILL_TIME = 9; // seconds: the frame shown when motion is reduced

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const mobile = rect.width < 768;
      let scale = mobile
        ? Math.min(window.devicePixelRatio || 1, 2) * 0.85
        : Math.min(window.devicePixelRatio || 1, 1.5) * 0.55;
      const maxPixels = mobile ? 850_000 : 1_100_000;
      if (rect.width * rect.height * scale * scale > maxPixels) {
        scale = Math.sqrt(maxPixels / (rect.width * rect.height));
      }
      canvas.width = Math.max(2, Math.round(rect.width * scale));
      canvas.height = Math.max(2, Math.round(rect.height * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uMobile, mobile ? 1 : 0);
    };

    const draw = (seconds: number) => {
      gl.uniform1f(uTime, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // about 30 fps is enough for slow motion
      last = now;
      draw(STILL_TIME + (now - start) / 1000);
    };

    const play = () => {
      if (running || reduced.matches || !onScreen || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const renderStill = () => {
      resize();
      draw(STILL_TIME);
    };

    resize();
    draw(STILL_TIME);
    setReady(true);
    play();

    const onResize = () => {
      if (running) resize();
      else renderStill();
    };
    const onVisibility = () => (document.hidden ? pause() : play());
    const onMotion = () => (reduced.matches ? (pause(), renderStill()) : play());
    const onLost = (e: Event) => {
      e.preventDefault();
      pause();
      setReady(false);
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) play();
      else pause();
    });
    io.observe(canvas);

    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onMotion);
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      pause();
      io.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onMotion);
      canvas.removeEventListener('webglcontextlost', onLost);
    };
  }, []);

  return (
    <div className="hero__bg" aria-hidden="true">
      <div className="hero__fallback" />
      <canvas ref={canvasRef} className={`hero__canvas${ready ? ' is-ready' : ''}`} />
      <div className="hero__scrim" />
    </div>
  );
}
