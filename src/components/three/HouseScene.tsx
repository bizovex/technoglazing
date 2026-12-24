import { useGLTF, useTexture } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import {
  AgXToneMapping, Color, DoubleSide, EquirectangularReflectionMapping, LinearFilter, MathUtils, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Object3D, PerspectiveCamera, ShaderMaterial, SRGBColorSpace, Texture, Vector3,
} from 'three';
import { smooth } from '@/utils';
import { sampleCamera } from './cameraPath';
import manifest from './houseManifest.json';

const M = '/models/';
const PROBE_GAIN = 2 ** 1.2; // probes are stored 1.2 stops down to keep their highlights

export interface WalkState { progress: number; invalidate?: () => void }

/** Glass: fresnel-weighted reflection of the outdoor probe, otherwise clear. */
const makeGlass = (probe: Texture) => new ShaderMaterial({
  transparent: true, depthWrite: false, side: DoubleSide,
  uniforms: { probe: { value: probe }, gain: { value: PROBE_GAIN } },
  vertexShader: `varying vec3 vW; varying vec3 vN;
    void main(){ vec4 w = modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader: `uniform sampler2D probe; uniform float gain; varying vec3 vW; varying vec3 vN;
    void main(){
      vec3 v=normalize(vW-cameraPosition); vec3 n=normalize(vN); if(dot(v,n)>0.) n=-n;
      float f=0.04+0.96*pow(1.-abs(dot(v,n)),5.); vec3 r=reflect(v,n);
      vec2 uv=vec2(atan(r.z,r.x)*0.15915494+0.5, asin(clamp(r.y,-1.,1.))*0.31830989+0.5);
      gl_FragColor=vec4(textureLod(probe,uv,1.).rgb*gain, clamp(f*1.7,0.,.85));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

/** Diffuse light comes from the baked lightmaps, so the probe should only add reflections. */
const reflectionsOnly = (m: MeshStandardMaterial) => {
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_maps>', `
      vec3 bakedLight = vec3(0.);
      #ifdef USE_LIGHTMAP
        vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
        bakedLight = lightMapTexel.rgb * lightMapIntensity;
        irradiance += bakedLight;
      #endif
      #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
        radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * clamp( dot( bakedLight, vec3( .33 ) ) * 1.1, .12, 1. );
      #endif`);
  };
};

function House({ state, onReady, onWarm }: { state: RefObject<WalkState>; onReady: () => void; onWarm: () => void }) {
  const { gl, scene, camera, invalidate, setDpr } = useThree();
  const { scene: model } = useGLTF(`${M}house.glb`);
  const loadedMaps = useTexture({ ext: `${M}lm-ext.webp`, int: `${M}lm-int.webp`, fur: `${M}lm-fur.webp`, lawn: `${M}lm-lawn.webp`, sky: `${M}sky.webp`, probeIn: `${M}probe-in.webp`, probeOut: `${M}probe-out.webp`, curtain: `${M}curtain.webp` });
  const loadedCards = useTexture(manifest.cards.map((c) => `${M}${c.name}.webp`));
  // The hook returns a new wrapper on each render; keep the first so set-up runs once.
  const [maps] = useState(loadedMaps);
  const [cardMaps] = useState(loadedCards);
  const doors = useRef<{ l?: Object3D; r?: Object3D }>({});

  useMemo(() => {
    Object.values(maps).forEach((t) => { t.colorSpace = SRGBColorSpace; });
    cardMaps.forEach((t) => { t.colorSpace = SRGBColorSpace; t.anisotropy = 4; });
    (['ext', 'int', 'fur', 'lawn'] as const).forEach((k) => { maps[k].channel = 1; maps[k].flipY = false; maps[k].anisotropy = 4; });
    [maps.sky, maps.probeIn, maps.probeOut].forEach((t) => { t.mapping = EquirectangularReflectionMapping; });
    maps.sky.minFilter = LinearFilter; maps.sky.generateMipmaps = false;
    maps.curtain.flipY = false;
    const glass = makeGlass(maps.probeOut);

    model.traverse((o) => {
      if (o.name === 'doorL') doors.current.l = o;
      if (o.name === 'doorR') doors.current.r = o;
      if (!(o instanceof Mesh)) return;
      let root: Object3D = o;
      while (root.parent && root.parent !== model) root = root.parent;
      const group = root.name.replace(/[._]?\d+$/, '');
      // Keep the original: the cached model can be set up more than once.
      const src = (o.userData.source ??= o.material) as MeshStandardMaterial;
      const kind = src.name.replace(/\.\d+$/, '');
      if (kind === 'glass') { o.material = glass; o.renderOrder = 2; return; }
      const glow = (manifest.emissive as unknown as Record<string, { color: [number, number, number]; strength: number }>)[kind];
      if (glow) {
        o.material = new MeshBasicMaterial({ side: DoubleSide, map: kind === 'winlit' ? maps.curtain : null, color: new Color(...(kind === 'winlit' ? [1, 1, 1] as const : glow.color)).multiplyScalar(glow.strength) });
        return;
      }
      const m = src.clone();
      const baked = group in manifest.lightmapScale ? (group as keyof typeof manifest.lightmapScale) : null;
      if (baked) { m.lightMap = maps[baked]; m.lightMapIntensity = Math.PI * manifest.lightmapScale[baked]; }
      m.envMap = baked === 'int' || baked === 'fur' ? maps.probeIn : maps.probeOut;
      m.envMapIntensity = PROBE_GAIN;
      // Dark metal picks up too much blue from the dusk sky, so warm it slightly.
      if (['frame', 'roof', 'clad'].includes(kind)) { m.envMapIntensity *= 0.6; m.color.multiply(new Color(1, 0.86, 0.68)); if (kind === 'roof') m.envMapIntensity *= 0.5; }
      [m.map, m.normalMap, m.roughnessMap].forEach((t) => { if (t) t.anisotropy = 8; });
      reflectionsOnly(m);
      o.material = m;
      o.matrixAutoUpdate = !baked;
    });
  }, [model, maps, cardMaps]);

  useLayoutEffect(() => { scene.background = maps.sky; }, [scene, maps]);

  const v = useMemo(() => ({ pos: new Vector3(), look: new Vector3(), px: 0, py: 0, tx: 0, ty: 0, slow: 0, frames: 0 }), []);
  useEffect(() => {
    state.current.invalidate = invalidate;
    const move = (e: PointerEvent) => {
      if (state.current.progress > 0.98 && window.scrollY > window.innerHeight * 2.4) return;
      v.tx = e.clientX / window.innerWidth - 0.5; v.ty = e.clientY / window.innerHeight - 0.5; invalidate();
    };
    window.addEventListener('pointermove', move, { passive: true });
    let live = true;
    // Decode and upload one texture per frame, so the page stays responsive while the scene prepares.
    const nextFrame = () => new Promise<void>((r) => { requestAnimationFrame(() => r()); });
    const warmUp = async () => {
      const textures = new Set<Texture>([...Object.values(maps), ...cardMaps]);
      model.traverse((o) => {
        if (o instanceof Mesh) Object.values(o.material as object).forEach((t) => { if (t instanceof Texture) textures.add(t); });
      });
      for (const t of textures) {
        if (!live) return;
        if (t.image instanceof HTMLImageElement) await t.image.decode().catch(() => undefined);
        gl.initTexture(t);
        await nextFrame();
      }
      await gl.compileAsync(scene, camera);
      if (!live) return;
      onWarm();
      await nextFrame();
      invalidate();
      await nextFrame();
      await nextFrame();
      if (live) onReady();
    };
    void warmUp();
    return () => { live = false; window.removeEventListener('pointermove', move); };
  }, [gl, scene, camera, invalidate, onWarm, onReady, state, v, model, maps, cardMaps]);

  useFrame(({ size }, dt) => {
    const p = state.current.progress;
    const cam = camera as PerspectiveCamera;
    const fov = sampleCamera(p, v.pos, v.look);
    v.px = MathUtils.damp(v.px, v.tx, 3, Math.min(dt, 0.05));
    v.py = MathUtils.damp(v.py, v.ty, 3, Math.min(dt, 0.05));
    if (Math.abs(v.px - v.tx) + Math.abs(v.py - v.ty) > 0.002) invalidate();
    const sway = MathUtils.lerp(0.7, 0.22, p);
    cam.position.set(v.pos.x + v.px * sway, v.pos.y - v.py * sway * 0.35, v.pos.z);
    cam.lookAt(v.look);
    // Match object-fit: cover of the 16:9 stills so the crossfade is seamless.
    const aspect = size.width / size.height;
    const half = Math.tan(MathUtils.degToRad(fov / 2)) * Math.min(1, 16 / 9 / aspect);
    cam.fov = MathUtils.radToDeg(Math.atan(half)) * 2;
    cam.updateProjectionMatrix();
    const open = smooth(p, 0.36, 0.62) * 1.5;
    if (doors.current.l) doors.current.l.rotation.y = open;
    if (doors.current.r) doors.current.r.rotation.y = -open;
    // Step the resolution down if a device cannot keep up.
    if (dt > 0.034 && dt < 0.4) v.slow++;
    if (++v.frames >= 45) { if (v.slow > 22 && gl.getPixelRatio() > 0.75) setDpr(Math.max(0.75, gl.getPixelRatio() - 0.25)); v.frames = 0; v.slow = 0; }
  });

  return (
    <>
      <primitive object={model} />
      {manifest.cards.map((c, i) => (
        <mesh key={`${c.name}${c.flip}`} position={[c.x, c.z, -c.y]} scale-x={c.flip} renderOrder={c.y > 5 && Math.abs(c.x) < 12 ? 1 : 3 + i}>
          <planeGeometry args={[c.w, c.h]} />
          <meshBasicMaterial map={cardMaps[i]} transparent alphaTest={0.03} depthWrite={false} side={DoubleSide} />
        </mesh>
      ))}
    </>
  );
}

export default function HouseScene({ state, onReady }: { state: RefObject<WalkState>; onReady: () => void }) {
  const [warm, setWarm] = useState(false);
  const onWarm = useCallback(() => setWarm(true), []);
  return (
    <Canvas
      frameloop={warm ? 'demand' : 'never'} dpr={[0.75, Math.min(window.devicePixelRatio, 1.5)]} flat={false}
      camera={{ position: [5.6, 1.5, 17], fov: 38, near: 0.1, far: 220 }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: AgXToneMapping, toneMappingExposure: manifest.exposure }}
      style={{ position: 'absolute', inset: 0, filter: 'contrast(1.12) saturate(1.1)' }} aria-hidden="true"
    >
      <House state={state} onReady={onReady} onWarm={onWarm} />
    </Canvas>
  );
}
