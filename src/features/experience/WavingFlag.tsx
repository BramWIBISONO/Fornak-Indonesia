import { useEffect, useRef } from 'react';
import { sitePath } from '../../content/sitePath';

const vertex = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
// Kain diam di tiang (kiri) dan makin bebas ke ujung; cahaya mengikuti kemiringan lipatan.
const fragment = `precision highp float;uniform sampler2D t;uniform float s,k;varying vec2 v;
void main(){
  float d=clamp((v.x-.02)/.94,0.,1.);
  float a=smoothstep(0.,.4,d)*(.3+.7*d)*k;
  float p=v.x*8.5-s*1.9+v.y*1.3, q=v.x*14.-s*2.8-v.y*2.2;
  vec2 o=vec2(cos(p)*.005,(sin(p)*.7+sin(q)*.3)*.016)*a;
  vec4 c=texture2D(t,v+o);
  float l=1.+(cos(p)*.10+cos(q)*.045)*a;
  gl_FragColor=vec4(min(c.rgb*l,vec3(c.a)),c.a);
}`;

/** Bendera pada foto hero. Gambar diam selalu ada; WebGL hanya menggantikannya bila tersedia. */
export function WavingFlag() {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const img = image.current, el = canvas.current;
    if (!img || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gl = el.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    let frame = 0, visible = true, ready = false, alive = true, clock = 0, last = 0;
    let sLoc: WebGLUniformLocation | null = null, kLoc: WebGLUniformLocation | null = null;

    const draw = (now: number) => {
      frame = 0;
      if (!alive || !visible || document.hidden) { last = 0; return; }
      clock += last ? Math.min(now - last, 60) / 1000 : 0;
      last = now;
      gl.uniform1f(sLoc, clock);
      gl.uniform1f(kLoc, Math.min(1, clock / 1.6));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = requestAnimationFrame(draw);
    };
    const wake = () => { if (ready && !frame) frame = requestAnimationFrame(draw); };
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
    const lost = (e: Event) => { e.preventDefault(); alive = false; el.classList.remove('is-on'); img.style.visibility = ''; };

    void img.decode().then(() => {
      if (!alive) return;
      const program = gl.createProgram()!;
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, 'p');
      gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      el.width = img.naturalWidth; el.height = img.naturalHeight;
      gl.viewport(0, 0, el.width, el.height);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      for (const [name, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, name, value);
      sLoc = gl.getUniformLocation(program, 's'); kLoc = gl.getUniformLocation(program, 'k');
      gl.uniform1f(sLoc, 0); gl.uniform1f(kLoc, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      ready = true;
      el.classList.add('is-on'); img.style.visibility = 'hidden';
      watch.observe(el); wake();
    }).catch(() => undefined);

    document.addEventListener('visibilitychange', wake);
    el.addEventListener('webglcontextlost', lost);
    return () => {
      alive = false; cancelAnimationFrame(frame); watch.disconnect(); img.style.visibility = '';
      document.removeEventListener('visibilitychange', wake); el.removeEventListener('webglcontextlost', lost);
      el.classList.remove('is-on');
    };
  }, []);

  return (
    <>
      <img ref={image} className="mp-stage__flag" src={sitePath('/assets/images/hero-bendera-1260.webp')} width="1260" height="800" alt="" fetchPriority="high" />
      <canvas ref={canvas} className="mp-stage__flag mp-stage__wave" />
    </>
  );
}
