// Der Schafti-Laden: Theke mit vier Sockeln, Regal, gestreiftes Dach und ein Schild. Vorn ist +z.
import * as THREE from 'three';
import { STALL } from '../data/stall';
import { stallText } from '../i18n/de';
import type { Stall } from '../sim/state';
import { offerSpot } from '../sim/stall';
import { BLUE, BRONZE, cyl, DARK, deck, GOLD, lash, log, PALE, POT, ring, WHITE, WOOD, type G } from './parts';
import type { SchaftiCrowd } from './schafti';
import { box, merge, plank } from './shapes';

const W = 4.7, FRONT = STALL.front;

export function stallBody() {
  const p: G[] = [];
  // Theke
  p.push(...deck(W, 0.09, 1.1, 0, STALL.top - 0.11, FRONT, 5, [DARK, WOOD]), box(W - 0.2, 0.8, 0.8, 0, 0.42, FRONT, WOOD));
  for (let i = 0; i < 8; i++) p.push(box(0.5, 0.62, 0.05, (i - 3.5) * 0.56, 0.42, FRONT + 0.42, i % 2 ? WHITE : BLUE, 'glaze'));
  for (const y of [0.09, 0.76]) p.push(box(W - 0.18, 0.05, 0.08, 0, y, FRONT + 0.43, BRONZE));
  for (let i = 0; i < STALL.places; i++) {
    const x = (i - (STALL.places - 1) / 2) * STALL.gap;
    p.push(cyl(0.38, 0.41, 0.06, x, STALL.top - 0.035, FRONT, i % 2 ? BLUE : WHITE, 20), ring(0.39, 0.022, x, STALL.top - 0.02, FRONT, GOLD));
  }
  // Pfosten und Dach mit gestreiftem Rand, vorn höher
  for (const s of [-1, 1]) {
    p.push(...log([s * 2.35, 0, 1.36], [s * 2.35, 3.0, 1.36], 0.08), ...log([s * 2.35, 0, -1.3], [s * 2.35, 2.75, -1.3], 0.08));
    p.push(...lash(0.09, s * 2.35, 2.75, 1.36, 4));
  }
  const n = 10, w = 4.94 / n;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * w, c = i % 2 ? WHITE : BLUE;
    p.push(box(w, 0.05, 2.9, 0, 0, 0, c, 'cloth').rotateX(0.09).translate(x, 2.95, 0));
    p.push(box(w, 0.24, 0.05, x, 2.7, 1.45, c, 'cloth'), cyl(w / 2, w / 2, 0.05, 0, 0, 0, c, 16, 'cloth').rotateX(Math.PI / 2).translate(x, 2.58, 1.45));
  }
  // Rückwand mit Regalen, Krügen und Fläschchen
  for (let i = 0; i < 16; i++) p.push(plank(0.28, 2.5, 0.07, (i - 7.5) * 0.29, 1.25, -1.36, i % 3 ? PALE : WOOD));
  for (const y of [1.35, 1.95]) {
    p.push(plank(4.3, 0.06, 0.34, 0, y, -1.15, DARK));
    for (let i = 0; i < 9; i++) {
      const x = -1.9 + i * 0.475, c = [BLUE, POT, WHITE][(i + (y > 1.5 ? 1 : 0)) % 3];
      p.push(cyl(0.12, 0.08, 0.22, x, y + 0.14, -1.13, c, 9), cyl(0.045, 0.1, 0.1, x, y + 0.3, -1.13, c, 9), cyl(0.06, 0.06, 0.03, x, y + 0.36, -1.13, GOLD, 9));
    }
  }
  return merge(p);
}

function signTexture() {
  const c = document.createElement('canvas'), x = c.getContext('2d')!;
  c.width = 768; c.height = 128;
  x.fillStyle = '#f7e9cb'; x.fillRect(0, 0, 768, 128);
  x.strokeStyle = '#3b2515'; x.lineWidth = 10; x.strokeRect(9, 9, 750, 110);
  x.fillStyle = '#3b2515'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 76px system-ui, sans-serif';
  x.fillText(stallText.sign, 384, 69, 710);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
export function stallSign() {
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.4), new THREE.MeshLambertMaterial({ map: signTexture() }));
  sign.position.set(0, 0.42, FRONT + 0.47);
  return sign;
}

/** Stellt das Angebot auf die Theke. */
export function drawOffers(m: Stall, crowd: SchaftiCrowd, time: number) {
  m.offers.forEach((o, i) => {
    if (!o) return;
    const { x, z } = offerSpot(m, i), t = time * 1.6 + i * 1.7;
    crowd.add(x, STALL.top, z, m.rot + Math.sin(t * 0.4) * 0.2, o.sort, { step: Math.sin(t) * 0.05, sway: Math.sin(t) * 0.025 });
  });
}
