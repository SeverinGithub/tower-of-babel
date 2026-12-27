// Zeichnet die Szene und zieht danach Tuschekonturen. Ein einziger Durchgang für das ganze Bild, egal wie viele Blöcke stehen.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const FRAGMENT = /* glsl */`
uniform sampler2D tColor, tDepth;
uniform vec2 pixel;
uniform float near, far, thick, slope;
varying vec2 vUv;
/** Kehrwert der Entfernung. Auf jeder ebenen Fläche ändert er sich im Bild gleichmäßig, deshalb bleibt sie ohne Linien. */
float closeness( vec2 at ) { return max( 1e-7, far / ( far - near ) - texture2D( tDepth, at ).r ); }
void main() {
  vec4 color = texture2D( tColor, vUv );
  vec2 x = vec2( pixel.x * thick, 0. ), y = vec2( 0., pixel.y * thick );
  float c = closeness( vUv ), l = closeness( vUv - x ), r = closeness( vUv + x ), u = closeness( vUv + y ), d = closeness( vUv - y );
  float top = max( c, max( max( l, r ), max( u, d ) ) );
  float bend = ( abs( l + r - 2. * c ) + abs( u + d - 2. * c ) ) / top;
  float dist = far * near / ( ( far - near ) * top );
  // Umrisse, wo dahinter etwas anderes liegt, und feinere Linien an Kanten
  float outline = smoothstep( 0.03, 0.09, bend ) * mix( 1., 0.45, smoothstep( 20., 110., dist ) ) * ( 1. - smoothstep( 180., 420., dist ) );
  float crease = smoothstep( 0.55, 1.5, bend / ( slope * thick ) ) * 0.5 * ( 1. - smoothstep( 8., 30., dist ) );
  float ink = 0.86 * max( outline, crease );
  color.rgb = mix( color.rgb, color.rgb * 0.12 + vec3( 0.012, 0.006, 0.004 ), ink );
  color.a = max( color.a, ink );
  gl_FragColor = color;
  // Ein wenig kräftigere Farben, wie gedruckt
  float grey = dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
  gl_FragColor.rgb = max( vec3( 0. ), mix( vec3( grey ), gl_FragColor.rgb, 1.1 ) );
  #include <colorspace_fragment>
}`;

export class ComicPipeline {
  private readonly target: THREE.WebGLRenderTarget;
  private readonly quad: FullScreenQuad;
  private readonly uniforms;

  constructor(private readonly renderer: THREE.WebGLRenderer) {
    this.target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1, THREE.FloatType) });
    this.uniforms = {
      tColor: { value: this.target.texture }, tDepth: { value: this.target.depthTexture }, pixel: { value: new THREE.Vector2() },
      near: { value: 0.1 }, far: { value: 1000 }, thick: { value: 1 }, slope: { value: 0.001 },
    };
    this.quad = new FullScreenQuad(new THREE.ShaderMaterial({
      uniforms: this.uniforms, fragmentShader: FRAGMENT, depthTest: false, depthWrite: false, transparent: true, blending: THREE.NoBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0., 1. ); }',
    }));
    // Sonst zählt die Anzeige mit ?debug nur den letzten Durchgang
    renderer.info.autoReset = false;
  }

  /** Nach jeder Größenänderung des Renderers. */
  resize() {
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.target.setSize(size.x, size.y);
    this.uniforms.pixel.value.set(1 / size.x, 1 / size.y);
    this.uniforms.thick.value = Math.max(1, size.y / 1100);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    const { renderer, uniforms } = this;
    uniforms.near.value = camera.near;
    uniforms.far.value = camera.far;
    uniforms.slope.value = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * uniforms.pixel.value.y;
    renderer.info.reset();
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    this.quad.render(renderer);
  }

  dispose() {
    this.target.depthTexture?.dispose();
    this.target.dispose();
    (this.quad.material as THREE.Material).dispose();
    this.quad.dispose();
  }
}
