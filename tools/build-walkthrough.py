"""Builds the home page walkthrough from the source footage in reference/walkthrough.

    pip install pillow opencv-python        (ffmpeg must be on PATH)
    python tools/build-walkthrough.py

Sources: arrive.mp4 (exterior, entrance, living room), kitchen.mp4, bedroom.png, office.png.
Writes public/media/tour, src/data/tour.json, public/media/walkthrough.mp4 and the two `gable-*` gallery images.
"""
import json, pathlib, shutil, subprocess, tempfile
import cv2
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'reference' / 'walkthrough', ROOT / 'public' / 'media' / 'tour'
FPS = 16
# name, source video, first and last second used. The footage's own cross-dissolves are cut out.
CLIPS = {'arrive': ('arrive.mp4', 0.0, 6.12), 'kitchen': ('kitchen.mp4', 5.15, 7.95)}
STILLS = ('bedroom', 'office')

def frame(video, seconds):
    cap = cv2.VideoCapture(str(SRC / video))
    last = cap.get(cv2.CAP_PROP_FRAME_COUNT) - 1
    cap.set(cv2.CAP_PROP_POS_FRAMES, min(last, round(seconds * cap.get(cv2.CAP_PROP_FPS))))
    ok, data = cap.read()
    if not ok:
        raise SystemExit(f'Cannot read {video} at {seconds}s')
    return Image.fromarray(cv2.cvtColor(data, cv2.COLOR_BGR2RGB))

shutil.rmtree(OUT, ignore_errors=True)
OUT.mkdir(parents=True)
counts = {}
for name, (video, start, end) in CLIPS.items():
    counts[name] = n = round((end - start) * FPS) + 1
    for i in range(n):
        frame(video, start + (end - start) * i / (n - 1)).save(OUT / f'{name}-{i:03d}.webp', quality=74, method=5)
    print(name, n, 'frames')
for name in STILLS:
    Image.open(SRC / f'{name}.png').convert('RGB').save(OUT / f'{name}.webp', quality=86, method=6)
(ROOT / 'src' / 'data' / 'tour.json').write_text(json.dumps(counts) + '\n')

# Gallery and project images, at the sizes the site already uses.
for key, picture in (('gable-exterior', frame('arrive.mp4', 0.0)), ('gable-interior', frame('arrive.mp4', 5.7))):
    for suffix in ('', '-sm'):
        target = ROOT / 'public' / 'images' / f'{key}{suffix}.webp'
        w, h = Image.open(target).size
        k = max(w / picture.width, h / picture.height)
        big = picture.resize((round(picture.width * k), round(picture.height * k)), Image.LANCZOS)
        x, y = (big.width - w) // 2, (big.height - h) // 2
        big.crop((x, y, x + w, y + h)).save(target, quality=80, method=6)

# The same journey as a video, for the gallery.
with tempfile.TemporaryDirectory() as tmp:
    tmp = pathlib.Path(tmp)
    scenes = [[Image.open(OUT / f'{n}-{i:03d}.webp').convert('RGB') for i in range(counts[n])] for n in CLIPS]
    for name in STILLS:
        im = Image.open(SRC / f'{name}.png').convert('RGB')
        steps = []
        for i in range(36):
            s = 1 + 0.1 * i / 35
            w, h = im.width / s, im.height / s
            steps.append(im.resize((1280, 720), Image.LANCZOS, box=((im.width - w) / 2, (im.height - h) / 2, (im.width + w) / 2, (im.height + h) / 2)))
        scenes.append(steps)
    fade, film = 8, scenes[0]
    for scene in scenes[1:]:
        film = film[:-fade] + [Image.blend(a, b, (i + 1) / (fade + 1)) for i, (a, b) in enumerate(zip(film[-fade:], scene[:fade]))] + scene[fade:]
    for i, im in enumerate(film):
        im.save(tmp / f'{i:04d}.png', compress_level=1)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', str(tmp / '%04d.png'), '-c:v', 'libx264', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(ROOT / 'public' / 'media' / 'walkthrough.mp4')], check=True)
    print('walkthrough.mp4', len(film) / FPS, 's')
