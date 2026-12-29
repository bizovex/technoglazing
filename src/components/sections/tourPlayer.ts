import { DISSOLVE, frameSrc, scenes, stillSrc, TOUR_SECONDS, type Scene } from '@/data/tour';
import { clamp, smooth } from '@/utils';

/**
 * Loads the walkthrough pictures and draws any moment of it onto a canvas.
 * Pictures arrive coarse-to-fine, so scrolling works early and sharpens in time as the rest land.
 * `step` 2 takes every other frame, for phones.
 */
export function createTourPlayer(canvas: HTMLCanvasElement, step: number, onFirstDraw: () => void) {
  const ctx = canvas.getContext('2d')!;
  const images = new Map<string, HTMLImageElement>();
  let progress = 0;
  let drawn = false;
  let stopped = false;

  const sources = scenes.map((s) => (s.kind === 'still' ? [stillSrc(s.name)] : Array.from({ length: s.count }, (_, i) => frameSrc(s.name, i))));

  const queue: string[] = [];
  for (const every of [16, 8, 4, 2, 1].filter((e) => e >= step)) {
    sources.forEach((list) => list.forEach((src, i) => { if ((i % every === 0 || i === list.length - 1) && !queue.includes(src)) queue.push(src); }));
  }
  const load = () => {
    const src = queue.shift();
    if (!src || stopped) return;
    const img = new Image();
    img.onload = () => { images.set(src, img); draw(progress); load(); };
    img.onerror = load;
    img.src = src;
  };

  /** The loaded picture closest to the one wanted. */
  const nearest = (list: string[], i: number) => {
    for (let d = 0; d < list.length; d++) {
      const img = images.get(list[i - d]) ?? images.get(list[i + d]);
      if (img) return img;
    }
    return undefined;
  };

  function paint(scene: Scene, index: number, k: number, alpha: number, push: number) {
    const list = sources[index];
    const img = nearest(list, Math.round(k * (list.length - 1)));
    if (!img) return false;
    const e = smooth(k, 0, 1);
    const view = scene.kind === 'still'
      ? { zoom: scene.from.zoom + (scene.to.zoom - scene.from.zoom) * e, x: scene.from.x + (scene.to.x - scene.from.x) * e, y: scene.from.y + (scene.to.y - scene.from.y) * e }
      : { zoom: 1, x: 0.5, y: 0.5 };
    const zoom = view.zoom * push;
    const cover = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight) * zoom;
    const w = img.naturalWidth * cover;
    const h = img.naturalHeight * cover;
    // Wide screens aim at the view point; tall screens keep the subject of the room in frame.
    const tall = canvas.width / canvas.height < 1;
    const aim = tall ? scene.focus : view.x;
    const amount = tall ? 1 : clamp((zoom - 1) / 0.16);
    const x = clamp(canvas.width / 2 - w * (0.5 + (aim - 0.5) * amount), canvas.width - w, 0);
    const y = clamp(canvas.height / 2 - h * (0.5 + (view.y - 0.5) * clamp((zoom - 1) / 0.16)), canvas.height - h, 0);
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, x, y, w, h);
    return true;
  }

  function draw(p: number) {
    progress = p;
    const t = p * TOUR_SECONDS;
    let start = 0;
    let index = 0;
    while (index < scenes.length - 1 && t > start + scenes[index].seconds) start += scenes[index++].seconds;
    const scene = scenes[index];
    const into = t - start;
    // The next room fades up while the camera is still moving forward through this one.
    const next = scenes[index + 1];
    const mix = next ? smooth(into, scene.seconds - DISSOLVE, scene.seconds) : 0;
    const settled = paint(scene, index, clamp(into / scene.seconds), 1, 1 + 0.07 * mix);
    if (next && mix > 0) paint(next, index + 1, 0, mix, 1.07 - 0.07 * mix);
    canvas.dataset.scene = mix > 0.5 ? next.name : scene.name;
    if (settled && !drawn) { drawn = true; onFirstDraw(); }
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 1.5);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    ctx.imageSmoothingQuality = 'high';
    draw(progress);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  for (let i = 0; i < 6; i++) load();

  return { draw, destroy: () => { stopped = true; observer.disconnect(); } };
}
