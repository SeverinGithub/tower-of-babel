// Das eine Material für alles Feste: Aquarelltextur, warmes weiches Licht, warme Schatten, sanfter Glanz auf Metall und Glasur.
import * as THREE from 'three';
import { comicTextures, GAIN } from './comic-textures';
import { layerOf, SURFACES, type Surface } from './shapes';

/** Wie stark ein Material glänzt. */
const GLOSS: Partial<Record<Surface, number>> = { metal: 1, glaze: 0.9, mud: 0.18, pot: 0.3, leaf: 0.2 };
/** Farbstich je Material: Holz wird Ocker, Stein sandig, Lehm wärmer. */
const GRADE: Partial<Record<Surface, [number, number, number]>> = {
  wood: [1.5, 1.36, 0.74], stone: [1.02, 1.02, 0.94], clay: [1.12, 1.08, 0.8], rope: [1.05, 1, 0.8], straw: [1.1, 1.02, 0.7], mud: [1.3, 1.25, 1], pot: [1.12, 1.1, 0.8], glaze: [1.1, 1.2, 0.86], leaf: [1.12, 1.02, 0.9],
};
const time = { value: 0 };
/** Lässt Feuer flackern. */
export const setComicTime = (t: number) => { time.value = t; };

const float = (n: number) => n.toFixed(4);
const VERTEX = /* glsl */`
attribute float aLayer;
varying vec2 vTex;
flat varying float vLayer;
#ifdef COMIC_GROUND
  attribute float aWet;
  varying float vWet;
#endif
#include <common>`;
const VERTEX_UV = /* glsl */`
#include <uv_vertex>
vTex = uv;
vLayer = aLayer;
#ifdef COMIC_GROUND
  vWet = aWet;
#endif
#if defined( COMIC_BLOCKS ) && defined( USE_INSTANCING )
  // Jeder Turmblock bekommt nach seinem Platz eins der Bilder, gespiegelt oder nicht. Selten sind es Kritzeleien.
  uvec3 cell = uvec3( ivec3( floor( instanceMatrix[ 3 ].xyz * 2. + 0.5 ) ) + 4096 );
  uint seed = ( cell.x * 73856093u ) ^ ( cell.y * 19349663u ) ^ ( cell.z * 83492791u );
  seed = ( seed ^ ( seed >> 15 ) ) * 2246822519u;
  seed = ( seed ^ ( seed >> 13 ) ) * 3266489917u;
  float pick = float( ( seed ^ ( seed >> 16 ) ) & 65535u ) / 65536.;
  vLayer += pick > 0.988 ? 3. : floor( pick * 3. );
  if ( fract( pick * 57. ) > 0.5 && pick <= 0.988 ) vTex.x = 1. - vTex.x;
#endif`;
const FRAGMENT = /* glsl */`
uniform sampler2DArray comicMap;
uniform float comicTime;
varying vec2 vTex;
flat varying float vLayer;
#ifdef COMIC_GROUND
  varying float vWet;
#endif
const float GLOSS[ ${SURFACES.length} ] = float[ ${SURFACES.length} ]( ${SURFACES.map((s) => float(GLOSS[s] ?? 0)).join(', ')} );
const vec3 GRADE[ ${SURFACES.length} ] = vec3[ ${SURFACES.length} ]( ${SURFACES.map((s) => `vec3( ${(GRADE[s] ?? [1, 1, 1]).map(float).join(', ')} )`).join(', ')} );
/** Flächen zur Sonne sind fast gleich hell, abgewandte fallen weich ab. */
float comicRamp( float d ) { return smoothstep( -0.05, 0.62, d ); }
#include <common>`;
const MAP = /* glsl */`
#ifdef COMIC_GROUND
  // Zwei Maßstäbe übereinander, damit man die Kachel aus der Ferne nicht sieht
  vec4 texel = texture( comicMap, vec3( vTex, ${float(layerOf('sand'))} ) );
  vec3 wide = texture( comicMap, vec3( vTex.yx * 0.083 + 0.37, ${float(layerOf('sand'))} ) ).rgb;
  // In der Ferne zählen nur noch die großen Flecken
  texel.rgb = mix( texel.rgb, vec3( ${float(1 / GAIN)} ), smoothstep( 15., 80., length( vViewPosition ) ) );
  texel = mix( texel, texture( comicMap, vec3( vTex * 1.3, ${float(layerOf('mud'))} ) ), vWet );
  texel.rgb *= mix( vec3( 1. ), wide * ${float(GAIN)}, 0.45 );
#else
  vec4 texel = texture( comicMap, vec3( vTex, vLayer ) );
#endif
diffuseColor.rgb *= texel.rgb * ${float(GAIN)} * GRADE[ int( vLayer + 0.5 ) ];`;
const FINISH = /* glsl */`
{
  float full = max( 0.02, dot( diffuseColor.rgb, vec3( 0.33 ) ) );
  float lit = clamp( dot( reflectedLight.directDiffuse, vec3( 0.33 ) ) / full, 0., 1. );
  // Schatten bleiben warm, nur etwas grauer
  float dark = 1. - smoothstep( 0.03, 0.45, lit );
  outgoingLight *= mix( vec3( 1. ), vec3( 1., 0.95, 1.06 ), dark );
  int kind = int( vLayer + 0.5 );
  float gloss = GLOSS[ kind ];
  vec3 eye = normalize( vViewPosition );
  #if NUM_DIR_LIGHTS > 0
    if ( gloss > 0. ) {
      float shine = dot( normal, normalize( directionalLights[ 0 ].direction + eye ) );
      outgoingLight += gloss * lit * vec3( 1., 0.95, 0.8 ) * ( 0.34 * smoothstep( 0.95, 0.995, shine ) + 0.12 * smoothstep( 0.75, 0.97, shine ) );
    }
  #endif
  outgoingLight += diffuseColor.rgb * 0.12 * smoothstep( 0.5, 1., 1. - abs( dot( normal, eye ) ) ) * ( 1. - dark * 0.6 );
  if ( kind == ${layerOf('fire')} ) outgoingLight = diffuseColor.rgb * ( 1.5 + 0.22 * sin( comicTime * 11. + vTex.x * 9. ) + 0.12 * sin( comicTime * 23. ) );
}
#include <opaque_fragment>`;

export interface ComicOptions extends THREE.MeshLambertMaterialParameters {
  /** Turmblöcke wechseln ihr Bild je nach Platz, der Boden mischt Sand und Schlamm. */
  use?: 'blocks' | 'ground';
}

/** Braucht Geometrie aus shapes.ts, denn Farbe und Textur stecken in den Eckpunkten. */
export function comicMaterial({ use, ...options }: ComicOptions = {}) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...options });
  m.defines = use === 'blocks' ? { COMIC_BLOCKS: '' } : use === 'ground' ? { COMIC_GROUND: '' } : {};
  m.onBeforeCompile = (s) => {
    s.uniforms.comicMap = { value: comicTextures() };
    s.uniforms.comicTime = time;
    s.vertexShader = s.vertexShader.replace('#include <common>', VERTEX).replace('#include <uv_vertex>', VERTEX_UV);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', FRAGMENT)
      .replace('#include <lights_lambert_pars_fragment>', THREE.ShaderChunk.lights_lambert_pars_fragment
        .replace('saturate( dot( geometryNormal, directLight.direction ) )', 'comicRamp( dot( geometryNormal, directLight.direction ) )'))
      .replace('#include <map_fragment>', MAP)
      .replace('#include <opaque_fragment>', FINISH);
  };
  return m;
}
