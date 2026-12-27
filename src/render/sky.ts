// Blasser Himmel mit flachen, gemalten Wolken: lange Pinselstriche und ausgefranste Haufen.
import * as THREE from 'three';
import { random, stroke } from './comic-textures';

const TOP = 0xb7cbe4, LOW = 0xcddbe8, CLOUD = '#e9ecea';
/** Rundum 360 Grad breit, vom Horizont bis zum Zenit hoch. */
const W = 4096, H = 1024;

function cloudTexture() {
  const cv = document.createElement('canvas'), rnd = random(41);
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d')!;
  /** Malt an Himmelsrichtung x und Höhe in Grad, über die Naht hinweg. Weiter oben wird alles breiter gezogen. */
  const at = (x: number, deg: number, turn: number, draw: () => void) => {
    for (const ox of [-W, 0, W]) {
      c.save();
      c.translate(x + ox, H * (1 - deg / 90));
      c.scale(1 / Math.cos(deg * Math.PI / 180), 1);
      c.rotate(turn);
      draw();
      c.restore();
    }
  };
  c.fillStyle = CLOUD;
  for (let i = 0; i < 34; i++) {
    const len = 190 + rnd() * 560, bend = (rnd() - 0.3) * 46, w = 3.5 + rnd() ** 2 * 11, n = 26;
    const pts = Array.from({ length: n }, (_, k): [number, number] => { const u = k / (n - 1); return [u * len, Math.sin(u * Math.PI * 0.8) * bend + (rnd() - 0.5) * 1.6]; });
    // Manche Striche laufen in einem zweiten, dünneren aus
    const tail = rnd() < 0.4 ? pts.slice(12).map(([x, y]): [number, number] => [x + 30, y + 11]) : null;
    at((i / 34) * W + rnd() * 90, 5 + rnd() * 50, 0.03 + rnd() * 0.13, () => { stroke(c, pts, w, CLOUD); if (tail) stroke(c, tail, w * 0.5, CLOUD); });
  }
  for (let i = 0; i < 13; i++) {
    const wide = 45 + rnd() * 70, high = wide * (0.3 + rnd() * 0.3);
    const puffs = Array.from({ length: 150 }, () => { const a = rnd() * 6.283, r = Math.sqrt(rnd()); return [Math.cos(a) * r * wide, Math.sin(a) * r * high, (1.05 - r) * high * 0.6 + 2 + rnd() ** 2 * 9]; });
    const crumbs = Array.from({ length: 7 }, () => { const a = rnd() * 6.283; return [Math.cos(a) * wide * 1.25, Math.sin(a) * high * 1.5, 1.5 + rnd() * 4]; });
    at(((i + rnd() * 0.7) / 13) * W, 9 + rnd() * 42, 0, () => {
      for (const [x, y, r] of [...puffs, ...crumbs]) { c.beginPath(); c.ellipse(x, y, r * 1.2, r, 0, 0, 6.3); c.fill(); }
    });
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = THREE.RepeatWrapping;
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function makeSky() {
  return new THREE.Mesh(new THREE.SphereGeometry(850, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { top: { value: new THREE.Color(TOP) }, low: { value: new THREE.Color(LOW) }, clouds: { value: cloudTexture() } },
    vertexShader: 'varying vec3 dir; void main(){ dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1. ); }',
    fragmentShader: /* glsl */`
      uniform vec3 top, low; uniform sampler2D clouds; varying vec3 dir;
      void main() {
        vec3 d = normalize( dir );
        vec4 cloud = texture2D( clouds, vec2( atan( d.z, d.x ) / 6.2831853 + 0.5, asin( clamp( d.y, 0., 1. ) ) / 1.5707963 ) );
        gl_FragColor = vec4( mix( mix( low, top, smoothstep( 0., 0.7, d.y ) ), cloud.rgb, cloud.a * 0.92 ), 1. );
        #include <colorspace_fragment>
      }`,
  }));
}
