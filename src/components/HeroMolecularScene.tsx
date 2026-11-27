import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { UI_COPY } from '../data/translations';

type CameraPreset = 'overview' | 'helix' | 'gimbal';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 0, 0);
const _dummyMatrix = new THREE.Matrix4();
const _dummyQuat = new THREE.Quaternion();
const _dummyPos = new THREE.Vector3();
const _dummyScale = new THREE.Vector3(1, 1, 1);
const _upVec = new THREE.Vector3(0, 1, 0);
const _dirVec = new THREE.Vector3();

const PRESET_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  overview: [0.45, 0.95, 6.2],
  helix: [2.2, 0.35, 3.65],
  gimbal: [-2.4, 1.95, 4.25],
};

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGoldGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(232, 198, 154, 1)');
    grad.addColorStop(0.35, 'rgba(217, 178, 122, 0.55)');
    grad.addColorStop(1, 'rgba(217, 178, 122, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface SceneHandles {
  scene: THREE.Scene;
  champagneGoldMat: THREE.MeshPhysicalMaterial;
  softGoldMat: THREE.MeshPhysicalMaterial;
  deepNavyTitaniumMat: THREE.MeshPhysicalMaterial;
  subtleWireRingMat: THREE.MeshBasicMaterial;
  particleMat: THREE.PointsMaterial;
  hemiLight: THREE.HemisphereLight;
}

export function HeroMolecularScene() {
  const { lang } = useLanguage();
  const { isLight } = useTheme();
  const t = UI_COPY[lang].scene3d;

  const mountRef = useRef<HTMLDivElement | null>(null);
  const handlesRef = useRef<SceneHandles | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [paused, setPaused] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const presetRef = useRef<CameraPreset>('overview');
  const transitionActiveRef = useRef<boolean>(false);
  const pausedRef = useRef<boolean>(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const h = handlesRef.current;
    if (!h) return;
    if (isLight) {
      const lightBg = 0xf4f7fb;
      h.scene.background = new THREE.Color(lightBg);
      h.scene.fog = new THREE.FogExp2(lightBg, 0.025);
      h.hemiLight.color.setHex(0xffffff);
      h.hemiLight.groundColor.setHex(0xd6e4f0);
      h.hemiLight.intensity = 1.15;
      h.champagneGoldMat.color.setHex(0x0d438a); // Logo Royal Blue
      h.softGoldMat.color.setHex(0xb58932); // Logo Crest Gold
      h.deepNavyTitaniumMat.color.setHex(0x0e7c7b); // Logo Clinical Teal
      h.subtleWireRingMat.color.setHex(0x0d438a);
      h.subtleWireRingMat.opacity = 0.24;
      h.particleMat.color.setHex(0x0e7c7b);
      h.particleMat.blending = THREE.NormalBlending;
      h.particleMat.opacity = 0.55;
    } else {
      const darkBg = 0x0b1420;
      h.scene.background = new THREE.Color(darkBg);
      h.scene.fog = new THREE.FogExp2(darkBg, 0.036);
      h.hemiLight.color.setHex(0x6e8fb8);
      h.hemiLight.groundColor.setHex(0x0b1420);
      h.hemiLight.intensity = 0.85;
      h.champagneGoldMat.color.setHex(0xd9b27a);
      h.softGoldMat.color.setHex(0xe8c69a);
      h.deepNavyTitaniumMat.color.setHex(0x162b47);
      h.subtleWireRingMat.color.setHex(0xd9b27a);
      h.subtleWireRingMat.opacity = 0.28;
      h.particleMat.color.setHex(0xe8c69a);
      h.particleMat.blending = THREE.AdditiveBlending;
      h.particleMat.opacity = 0.8;
    }
  }, [isLight]);

  const selectPreset = (next: CameraPreset) => {
    setPreset(next);
    presetRef.current = next;
    transitionActiveRef.current = true;
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    const bgHex = isLight ? 0xf4f7fb : 0x0b1420;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, isLight ? 0.025 : 0.036);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(...PRESET_POSITIONS.overview);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(
      isLight ? 0xffffff : 0x6e8fb8,
      isLight ? 0xd6e4f0 : 0x0b1420,
      isLight ? 1.15 : 0.85
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe7c2, 2.5);
    keyLight.position.set(5, 6, 5);
    keyLight.castShadow = !isSoftwareGl;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5282bd, 1.45);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.8;
    controls.target.set(0, 0, 0);

    controls.addEventListener('start', () => {
      transitionActiveRef.current = false;
    });

    const disposableGeometries: THREE.BufferGeometry[] = [];
    const disposableMaterials: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    const champagneGoldMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0x0d438a : 0xd9b27a,
      metalness: 0.92,
      roughness: 0.18,
      anisotropy: 0.7,
      clearcoat: 0.45,
    });

    const softGoldMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0xb58932 : 0xe8c69a,
      metalness: 0.88,
      roughness: 0.22,
    });

    const deepNavyTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: isLight ? 0x0e7c7b : 0x162b47,
      metalness: 0.78,
      roughness: 0.28,
      clearcoat: 0.6,
    });

    const crystalNodeMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7f4ef,
      metalness: 0.1,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.65 : 1,
      ior: 1.54,
      thickness: 0.8,
      attenuationColor: new THREE.Color(0xd9b27a),
      attenuationDistance: 1.5,
      clearcoat: 1.0,
    });

    const subtleWireRingMat = new THREE.MeshBasicMaterial({
      color: isLight ? 0x0d438a : 0xd9b27a,
      transparent: true,
      opacity: isLight ? 0.24 : 0.28,
    });

    disposableMaterials.push(
      champagneGoldMat,
      softGoldMat,
      deepNavyTitaniumMat,
      crystalNodeMat,
      subtleWireRingMat
    );

    const assemblyGroup = new THREE.Group();
    scene.add(assemblyGroup);

    const helixGroup = new THREE.Group();
    assemblyGroup.add(helixGroup);

    const strandPointsA: THREE.Vector3[] = [];
    const strandPointsB: THREE.Vector3[] = [];
    const turns = 1.65;
    const heightSpan = 3.0;
    const radius = 0.68;
    const segments = 56;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * heightSpan;
      const taper = 0.85 + 0.15 * Math.sin(t * Math.PI);
      strandPointsA.push(
        new THREE.Vector3(Math.cos(angle) * radius * taper, y, Math.sin(angle) * radius * taper)
      );
      strandPointsB.push(
        new THREE.Vector3(
          Math.cos(angle + Math.PI) * radius * taper,
          y,
          Math.sin(angle + Math.PI) * radius * taper
        )
      );
    }

    const curveA = new THREE.CatmullRomCurve3(strandPointsA);
    const curveB = new THREE.CatmullRomCurve3(strandPointsB);

    const tubeGeoA = new THREE.TubeGeometry(curveA, 96, 0.068, 20, false);
    const tubeGeoB = new THREE.TubeGeometry(curveB, 96, 0.068, 20, false);
    disposableGeometries.push(tubeGeoA, tubeGeoB);

    const strandMeshA = new THREE.Mesh(tubeGeoA, champagneGoldMat);
    const strandMeshB = new THREE.Mesh(tubeGeoB, deepNavyTitaniumMat);
    helixGroup.add(strandMeshA, strandMeshB);

    const rungCount = 14;
    const rungGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 10);
    const nodeGeo = new THREE.SphereGeometry(0.105, 22, 22);
    const collarGeo = new THREE.SphereGeometry(0.082, 16, 16);
    disposableGeometries.push(rungGeo, nodeGeo, collarGeo);

    const rungInstanced = new THREE.InstancedMesh(rungGeo, softGoldMat, rungCount);
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, crystalNodeMat, rungCount);
    const collarInstanced = new THREE.InstancedMesh(collarGeo, champagneGoldMat, rungCount * 2);

    for (let i = 0; i < rungCount; i++) {
      const t = (i + 0.5) / rungCount;
      const pA = curveA.getPointAt(t);
      const pB = curveB.getPointAt(t);

      _dummyPos.addVectors(pA, pB).multiplyScalar(0.5);
      _dirVec.subVectors(pB, pA);
      const len = _dirVec.length();
      _dirVec.normalize();
      _dummyQuat.setFromUnitVectors(_upVec, _dirVec);
      _dummyScale.set(1, len, 1);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      rungInstanced.setMatrixAt(i, _dummyMatrix);

      const nodeScale = 0.78 + 0.34 * Math.sin(t * Math.PI);
      _dummyScale.set(nodeScale, nodeScale, nodeScale);
      _dummyQuat.identity();
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      nodeInstanced.setMatrixAt(i, _dummyMatrix);

      _dummyScale.set(1, 1, 1);
      _dummyMatrix.compose(pA, _dummyQuat, _dummyScale);
      collarInstanced.setMatrixAt(i * 2, _dummyMatrix);
      _dummyMatrix.compose(pB, _dummyQuat, _dummyScale);
      collarInstanced.setMatrixAt(i * 2 + 1, _dummyMatrix);
    }

    rungInstanced.instanceMatrix.needsUpdate = true;
    nodeInstanced.instanceMatrix.needsUpdate = true;
    collarInstanced.instanceMatrix.needsUpdate = true;
    rungInstanced.computeBoundingSphere();
    nodeInstanced.computeBoundingSphere();
    collarInstanced.computeBoundingSphere();
    helixGroup.add(rungInstanced, nodeInstanced, collarInstanced);

    const spindleProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.78),
      new THREE.Vector2(0.055, -1.7),
      new THREE.Vector2(0.025, -1.2),
      new THREE.Vector2(0.014, 0),
      new THREE.Vector2(0.025, 1.2),
      new THREE.Vector2(0.055, 1.7),
      new THREE.Vector2(0.0, 1.78),
    ];
    const spindleGeo = new THREE.LatheGeometry(spindleProfile, 28);
    disposableGeometries.push(spindleGeo);
    const spindleMesh = new THREE.Mesh(spindleGeo, softGoldMat);
    helixGroup.add(spindleMesh);

    const gimbalGroup = new THREE.Group();
    assemblyGroup.add(gimbalGroup);

    const outerRingGeo = new THREE.TorusGeometry(1.92, 0.015, 16, 110);
    const midRingGeo = new THREE.TorusGeometry(1.56, 0.013, 16, 96);
    const innerRingGeo = new THREE.TorusGeometry(1.24, 0.011, 16, 84);
    const equatorialRingGeo = new THREE.TorusGeometry(2.14, 0.006, 12, 120);
    disposableGeometries.push(outerRingGeo, midRingGeo, innerRingGeo, equatorialRingGeo);

    const outerRing = new THREE.Mesh(outerRingGeo, champagneGoldMat);
    outerRing.rotation.set(Math.PI * 0.22, Math.PI * 0.14, 0);

    const midRing = new THREE.Mesh(midRingGeo, softGoldMat);
    midRing.rotation.set(-Math.PI * 0.3, Math.PI * 0.34, 0);

    const innerRing = new THREE.Mesh(innerRingGeo, champagneGoldMat);
    innerRing.rotation.set(Math.PI * 0.42, -Math.PI * 0.22, 0);

    const equatorialRing = new THREE.Mesh(equatorialRingGeo, subtleWireRingMat);
    equatorialRing.rotation.set(Math.PI * 0.48, 0.1, 0);

    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.012, 0.055, 0.012);
    disposableGeometries.push(tickGeo);
    const tickInstanced = new THREE.InstancedMesh(tickGeo, softGoldMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      _dummyPos.set(Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0);
      _dummyQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a + Math.PI / 2);
      _dummyScale.set(1, i % 3 === 0 ? 1.55 : 0.85, 1);
      _dummyMatrix.compose(_dummyPos, _dummyQuat, _dummyScale);
      tickInstanced.setMatrixAt(i, _dummyMatrix);
    }
    tickInstanced.instanceMatrix.needsUpdate = true;
    tickInstanced.computeBoundingSphere();
    outerRing.add(tickInstanced);

    gimbalGroup.add(outerRing, midRing, innerRing, equatorialRing);

    const particleCount = 72;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.3 + ((i * 37) % 100) / 80;
      const theta = i * 2.39996;
      const y = (((i * 19) % 100) / 100 - 0.5) * 3.4;
      particlePositions[i * 3] = Math.cos(theta) * r;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const glowTex = createGoldGlowTexture();
    disposableGeometries.push(particleGeo);
    disposableTextures.push(glowTex);

    const particleMat = new THREE.PointsMaterial({
      map: glowTex,
      color: isLight ? 0x0e7c7b : 0xe8c69a,
      size: 0.09,
      transparent: true,
      opacity: isLight ? 0.55 : 0.8,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });
    disposableMaterials.push(particleMat);

    const particles = new THREE.Points(particleGeo, particleMat);
    assemblyGroup.add(particles);

    handlesRef.current = {
      scene,
      champagneGoldMat,
      softGoldMat,
      deepNavyTitaniumMat,
      subtleWireRingMat,
      particleMat,
      hemiLight,
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (!pausedRef.current) {
        helixGroup.rotation.y += delta * 0.22;
        helixGroup.position.y = Math.sin(elapsed * 0.85) * 0.05;
        outerRing.rotation.z += delta * 0.1;
        midRing.rotation.x -= delta * 0.08;
        innerRing.rotation.y += delta * 0.14;
        equatorialRing.rotation.z -= delta * 0.05;
        particles.rotation.y -= delta * 0.06;
      }

      if (transitionActiveRef.current) {
        const targetArr = PRESET_POSITIONS[presetRef.current];
        _targetPos.set(targetArr[0], targetArr[1], targetArr[2]);
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 4.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 4.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 4.5, delta);
        controls.target.lerp(_targetLook, 1 - Math.exp(-5 * delta));
        if (camera.position.distanceTo(_targetPos) < 0.02) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      handlesRef.current = null;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      disposableGeometries.forEach((g) => g.dispose());
      disposableMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const presetLabels: Record<CameraPreset, string> = {
    overview: t.overview,
    helix: t.helix,
    gimbal: t.gimbal,
  };

  return (
    <div className="relative flex flex-col w-full h-full min-h-[420px] lg:min-h-[560px] bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl overflow-hidden">
      {/* Subtle geometric measurement frame overlay */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--v-border-subtle)] bg-[var(--v-surface)]">
        <span className="text-xs font-medium tracking-[0.12em] uppercase text-[var(--v-muted)]">
          {t.title}
        </span>
        <span className="text-xs font-mono tabular-nums text-[var(--v-gold)]">
          {t.hint}
        </span>
      </div>

      <div
        ref={mountRef}
        aria-label="Interactive 3D scientific medical sculpture with concentric orbital rings"
        className="relative flex-1 w-full cursor-grab active:cursor-grabbing"
      />

      {/* Non-occluding bottom camera dock */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[var(--v-surface)] border-t border-[var(--v-border-subtle)]">
        <div className="flex items-center gap-1" role="group" aria-label="3D camera views">
          {(Object.keys(PRESET_POSITIONS) as CameraPreset[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectPreset(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)] ${
                preset === key
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] font-semibold'
                  : 'text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)]'
              }`}
            >
              {presetLabels[key]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.resume : t.pause}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            {paused ? <Play className="w-3.5 h-3.5 text-[var(--v-gold)]" /> : <Pause className="w-3.5 h-3.5 text-[var(--v-gold)]" />}
            <span>{paused ? t.resume : t.pause}</span>
          </button>
          <button
            type="button"
            onClick={() => selectPreset('overview')}
            aria-label={t.reset}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[var(--v-gold)]" />
            <span>{t.reset}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
