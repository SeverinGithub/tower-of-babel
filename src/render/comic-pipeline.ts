// Zeichnet die Szene und legt danach Kontaktschatten, feine braune Kanten, Leuchten und Farbstimmung darüber.
// Ein einziger Durchgang für das ganze Bild, egal wie viele Blöcke stehen.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const FRAGMENT = /* glsl */`
uniform sampler2D tColor, tDepth;
uniform vec2 pixel;
uniform float near, far, thick, slope, haze;
varying vec2 vUv;
/** Kehrwert der Entfernung. Auf jeder ebenen Fläche ändert er sich im Bild gleichmäßig, deshalb bleibt sie ohne Linien. */
float closeness( vec2 at ) { return max( 1e-7, far / ( far - near ) - texture2D( tDepth, at ).r ); }
/** Weiches Leuchten aus einer stark verkleinerten Fassung des Bildes. */
vec3 glow( float lod, float r ) {
  vec2 s = pixel * exp2( lod ) * r, w = vec2( s.x * 1.5, 0. ), h = vec2( 0., s.y * 1.5 );
  return 0.125 * ( textureLod( tColor, vUv + w, lod ).rgb + textureLod( tColor, vUv - w, lod ).rgb + textureLod( tColor, vUv + h, lod ).rgb + textureLod( tColor, vUv - h, lod ).rgb
    + textureLod( tColor, vUv + s, lod ).rgb + textureLod( tColor, vUv - s, lod ).rgb
    + textureLod( tColor, vUv + vec2( s.x, -s.y ), lod ).rgb + textureLod( tColor, vUv + vec2( -s.x, s.y ), lod ).rgb );
}
/** Dunkelt Winkel ab, in denen beide Nachbarn näher liegen als die Mitte. */
float corner( float c, float z, vec2 dir, float reach ) {
  float size = clamp( reach / ( z * slope ), 1.5, 26. );
  vec2 s = dir * pixel * size;
  float a = closeness( vUv + s ) - c, b = closeness( vUv - s ) - c, unit = c * size * slope;
  // Ein großer Sprung ist ein Umriss und kein Winkel, dort gäbe es sonst kastige Ränder
  return smoothstep( 0.15, 1.3, ( a + b ) / unit ) * ( 1. - smoothstep( 1.6, 3., max( abs( a ), abs( b ) ) / unit ) );
}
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
  float ink = max( outline * 0.34, crease * 0.3 );
  color.rgb = mix( color.rgb, color.rgb * vec3( 0.34, 0.25, 0.2 ), ink );
  color.a = max( color.a, ink );
  float z = far * near / ( ( far - near ) * c ), near_by = 1. - smoothstep( 50., 150., z );
  if ( near_by > 0. ) {
    float shade = 0.;
    for ( int i = 0; i < 2; i ++ ) {
      float reach = i == 0 ? 0.1 : 0.28;
      shade += corner( c, z, vec2( 1., 0. ), reach ) + corner( c, z, vec2( 0., 1. ), reach ) + corner( c, z, vec2( 0.7, 0.7 ), reach ) + corner( c, z, vec2( 0.7, -0.7 ), reach );
    }
    color.rgb *= mix( vec3( 1. ), vec3( 0.6, 0.52, 0.46 ), min( 1., shade * 0.24 ) * near_by );
  }
  if ( haze > 0. ) color.rgb = mix( color.rgb, 0.5 * ( glow( 3., 1. ) + glow( 5., 1. ) ) * vec3( 1.04, 1.01, 0.93 ), haze );
  // Schwarz gibt es nicht, und helle Stellen laufen weich aus
  color.rgb = color.rgb * 0.985 + vec3( 0.012, 0.008, 0.004 ) * color.a;
  vec3 over = max( vec3( 0. ), color.rgb - 0.7 );
  color.rgb = min( color.rgb, vec3( 0.7 ) ) + 0.3 * over / ( over + 0.3 );
  gl_FragColor = color;
  float grey = dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
  gl_FragColor.rgb = max( vec3( 0. ), mix( vec3( grey ), gl_FragColor.rgb, 1.06 ) );
  #include <colorspace_fragment>
}`;

export class ComicPipeline {
  private readonly target: THREE.WebGLRenderTarget;
  private readonly quad: FullScreenQuad;
  private readonly uniforms;

  /** `haze` ist die Stärke des Leuchtens. Bilder ohne Hintergrund brauchen 0. */
  constructor(private readonly renderer: THREE.WebGLRenderer, haze = 0.16) {
    this.target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1, THREE.FloatType),
      generateMipmaps: haze > 0, minFilter: haze > 0 ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter });
    this.uniforms = {
      tColor: { value: this.target.texture }, tDepth: { value: this.target.depthTexture }, pixel: { value: new THREE.Vector2() },
      near: { value: 0.1 }, far: { value: 1000 }, thick: { value: 1 }, slope: { value: 0.001 }, haze: { value: haze },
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
