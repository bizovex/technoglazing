/**
 * The home page walkthrough: one continuous journey through the house, played by scrolling.
 * The pictures are made by tools/build-walkthrough.py.
 */
import counts from './tour.json';

/** Part of a still to show: `zoom` 1 is the whole picture, `x`/`y` is the point the camera moves towards. */
type View = { zoom: number; x: number; y: number };

export type Scene = {
  name: string;
  /** Share of the journey, in seconds of the equivalent film. */
  seconds: number;
  /** Where to look when a tall screen can only show part of the width (0 left, 1 right). */
  focus: number;
} & ({ kind: 'frames'; count: number } | { kind: 'still'; from: View; to: View });

export const scenes: Scene[] = [
  { kind: 'frames', name: 'arrive', count: counts.arrive, seconds: 6.1, focus: 0.5 },
  { kind: 'frames', name: 'kitchen', count: counts.kitchen, seconds: 2.8, focus: 0.66 },
  { kind: 'still', name: 'bedroom', seconds: 2.4, focus: 0.34, from: { zoom: 1, x: 0.5, y: 0.5 }, to: { zoom: 1.16, x: 0.36, y: 0.6 } },
  { kind: 'still', name: 'office', seconds: 2.4, focus: 0.42, from: { zoom: 1.02, x: 0.6, y: 0.5 }, to: { zoom: 1.16, x: 0.4, y: 0.58 } },
];

/** Length of the dissolve from one scene into the next, in seconds. */
export const DISSOLVE = 0.7;

export const TOUR_SECONDS = scenes.reduce((sum, s) => sum + s.seconds, 0);

export const frameSrc = (name: string, i: number) => `/media/tour/${name}-${String(i).padStart(3, '0')}.webp`;
export const stillSrc = (name: string) => `/media/tour/${name}.webp`;
export const POSTER = frameSrc('arrive', 0);
