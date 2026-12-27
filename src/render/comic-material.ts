// Das eine Material für alles Feste: gemalte Textur, Licht in Stufen, Schraffur im Schatten, Glanzlichter auf Metall und Glasur.
import * as THREE from 'three';
import { comicTextures, GAIN } from './comic-textures';
import { layerOf, SURFACES, type Surface } from './shapes';

/** Wie stark ein Material glänzt. */
const GLOSS: Partial<Record<Surface, number>> = { metal: 1, glaze: 0.9, mud: 0.18, pot: 0.3, leaf: 0.2 };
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
  float pick = fract( sin( dot( floor( instanceMatrix[ 3 ].xyz + 0.5 ), vec3( 12.9898, 78.233, 37.719 ) ) ) * 43758.5453 );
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
/** Drei Lichtstufen mit weichem Übergang. */
float comicRamp( float d ) { return 0.62 * smoothstep( 0., 0.09, d ) + 0.38 * smoothstep( 0.4, 0.52, d ); }
#include <common>`;
const MAP = /* glsl */`
#ifdef COMIC_GROUND
  // Zwei Maßstäbe übereinander, damit man die Kachel aus der Ferne nicht sieht
  vec4 texel = texture( comicMap, vec3( vTex, ${float(layerOf('sand'))} ) );
  vec3 wide = texture( comicMap, vec3( vTex.yx * 0.083 + 0.37, ${float(layerOf('sand'))} ) ).rgb;
  texel = mix( texel, texture( comicMap, vec3( vTex * 1.3, ${float(layerOf('mud'))} ) ), vWet );
  texel.a = texture( comicMap, vec3( vTex * 3.5, 0. ) ).a;
  texel.rgb *= mix( vec3( 1. ), wide * ${float(GAIN)}, 0.4 );
#else
  vec4 texel = texture( comicMap, vec3( vTex, vLayer ) );
#endif
diffuseColor.rgb *= texel.rgb * ${float(GAIN)};`;
const FINISH = /* glsl */`
{
  float full = max( 0.02, dot( diffuseColor.rgb, vec3( 0.33 ) ) );
  float lit = clamp( dot( reflectedLight.directDiffuse, vec3( 0.33 ) ) / full, 0., 1. );
  // Schatten kühl und schraffiert
  float dark = 1. - smoothstep( 0.06, 0.5, lit );
  outgoingLight *= mix( vec3( 1. ), vec3( 0.86, 0.88, 1.04 ), dark );
  outgoingLight *= 1. - 0.42 * dark * texel.a;
  int kind = int( vLayer + 0.5 );
  float gloss = GLOSS[ kind ];
  vec3 eye = normalize( vViewPosition );
  #if NUM_DIR_LIGHTS > 0
    if ( gloss > 0. ) {
      float shine = dot( normal, normalize( directionalLights[ 0 ].direction + eye ) );
      outgoingLight += gloss * lit * vec3( 1., 0.95, 0.8 ) * ( 0.75 * smoothstep( 0.965, 0.98, shine ) + 0.16 * smoothstep( 0.86, 0.89, shine ) );
    }
  #endif
  outgoingLight += diffuseColor.rgb * 0.3 * smoothstep( 0.62, 0.9, 1. - abs( dot( normal, eye ) ) ) * ( 1. - dark * 0.6 );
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
