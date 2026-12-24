import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';

/** Camera keyframes from the lawn, through the doors, to the living space. Units are metres. */
const keys: { p: number; pos: [number, number, number]; look: [number, number, number]; fov: number }[] = [
  { p: 0.0, pos: [5.6, 1.5, 17], look: [-4.5, 3.9, -2], fov: 38 },
  { p: 0.34, pos: [2.2, 1.55, 10], look: [-0.8, 3.0, -2.5], fov: 43 },
  { p: 0.58, pos: [0.15, 1.6, 3.4], look: [0, 2.3, -5], fov: 50 },
  { p: 0.78, pos: [0, 1.62, -0.6], look: [-0.03, 1.95, -7], fov: 57 },
  { p: 1.0, pos: [0, 1.62, -2.3], look: [-0.05, 1.75, -8], fov: 58 },
];

const pos = new CatmullRomCurve3(keys.map((k) => new Vector3(...k.pos)), false, 'centripetal');
const look = new CatmullRomCurve3(keys.map((k) => new Vector3(...k.look)), false, 'centripetal');

export function sampleCamera(p: number, outPos: Vector3, outLook: Vector3): number {
  let i = 0;
  while (i < keys.length - 2 && p > keys[i + 1].p) i++;
  const t = MathUtils.clamp((p - keys[i].p) / (keys[i + 1].p - keys[i].p), 0, 1);
  const u = (i + t) / (keys.length - 1);
  pos.getPoint(u, outPos);
  look.getPoint(u, outLook);
  return MathUtils.lerp(keys[i].fov, keys[i + 1].fov, t);
}
