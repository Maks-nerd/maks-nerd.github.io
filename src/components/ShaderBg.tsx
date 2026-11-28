"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

// Flowing aurora made of layered value noise. Mouse gently bends the field.
const FRAG = `
precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float s;uniform float l;
uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform vec3 bg;uniform vec3 paper;uniform float wash;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r.xy;vec2 q=uv;q.x*=r.x/r.y;
 float tt=t*.04;
 vec2 mm=(m-.5)*.35;
 float f=fbm(q*1.6+vec2(tt,-tt)+mm+fbm(q*2.2-tt+s*.6));
 // colours come from CSS variables (--sh-*), so the palette lives in one place
 vec3 col=mix(c1,c2,smoothstep(.35,.75,f+uv.y*.25));
 col=mix(col,c3,smoothstep(.62,.9,fbm(q*1.1+tt*1.3+3.))*.55);
 float glow=smoothstep(.38,.9,f)*(.75-uv.y*.35);
 vec3 o=bg+col*glow*.85;
 o*=1.-length(uv-.5)*.5;
 // light theme: same field, painted as soft pastel washes on paper
 // a wider, softer mask than the dark theme: on paper a faint glow just disappears
 float gl=smoothstep(.26,.78,f)*(.95-uv.y*.3);
 vec3 lo=mix(paper,col,gl*wash);
 lo*=1.-length(uv-.5)*.08;
 o=mix(o,lo,l);
 o+= (h(gl_FragCoord.xy+t)-.5)*.018;
 gl_FragColor=vec4(o,1.);
}`;

export default function ShaderBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");
    const uS = gl.getUniformLocation(prog, "s");
    const uL = gl.getUniformLocation(prog, "l");
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uC1 = U("c1"), uC2 = U("c2"), uC3 = U("c3"), uBg = U("bg"), uPaper = U("paper"), uWash = U("wash");
    const hex = (v: string): [number, number, number] => {
      const h = v.trim().replace("#", "");
      const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const v = (k: string) => cs.getPropertyValue(k);
      gl.uniform3f(uC1, ...hex(v("--sh-1")));
      gl.uniform3f(uC2, ...hex(v("--sh-2")));
      gl.uniform3f(uC3, ...hex(v("--sh-3")));
      gl.uniform3f(uBg, ...hex(v("--sh-bg")));
      gl.uniform3f(uPaper, ...hex(v("--sh-paper")));
      gl.uniform1f(uWash, parseFloat(v("--sh-wash")) || 0.42);
    };
    readColors();
    // eased 0 → 1 blend between themes so the shader crossfades with the page
    let light = document.documentElement.dataset.theme === "light" ? 1 : 0;
    let lightTarget = light;
    const themeObs = new MutationObserver(() => {
      readColors();
      lightTarget = document.documentElement.dataset.theme === "light" ? 1 : 0;
      if (reduce) {
        light = lightTarget;
        raf = requestAnimationFrame(frame);
      }
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let scroll = 0;
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      // Phones fire resize every time the address bar slides in or out. Re-allocating the canvas then
      // blanks it for a frame, which is the jitter at the bottom of the page. Ignore height-only nudges.
      const w = window.innerWidth;
      const hgt = window.innerHeight;
      if (w === lastW && Math.abs(hgt - lastH) < 160) return;
      lastW = w;
      lastH = hgt;
      // render at reduced resolution: it's a soft blur, nobody can tell, and phones stay cool
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.5;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(Math.max(hgt, screen.height * 0.9) * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    const onScroll = () => {
      scroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    const start = performance.now();
    const frame = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, reduce ? 20 : (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.uniform1f(uS, scroll);
      light += (lightTarget - light) * 0.12;
      gl.uniform1f(uL, light);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduce && !document.hidden) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // lvh = the tallest the viewport ever gets, so the canvas never has to grow while the toolbar moves
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed left-0 top-0 -z-10 h-lvh w-full" />;
}
