import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { buildFormations, SPIN, WAVE } from './formations';

// One set of blocks that rebuilds itself into a new shape for each part of the
// page. The page tells it which shape to show with a "gurk:formation" event.

const N = 180;

function Blocks() {
  const mesh = useRef<THREE.InstancedMesh>(null!);
  const group = useRef<THREE.Group>(null!);
  const forms = useMemo(() => buildFormations(N), []);
  const target = useRef(0);
  const { viewport, size } = useThree();

  // live state for every block
  const s = useMemo(() => {
    const f = forms[0];
    const rand = Math.random;
    const pos = new Float32Array(N * 3);
    // start scattered, then fly in to build the G
    for (let i = 0; i < N * 3; i++) pos[i] = (rand() - 0.5) * 14;
    return {
      pos,
      col: f.col.slice(),
      scale: new Float32Array(N),
      rot: new Float32Array(N * 3),
      speed: Float32Array.from({ length: N }, () => 0.035 + rand() * 0.05),
      phase: Float32Array.from({ length: N }, () => rand() * Math.PI * 2),
    };
  }, [forms]);

  useEffect(() => {
    const on = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i === 'number' && forms[i]) target.current = i;
    };
    window.addEventListener('gurk:formation', on);
    const start = (window as any).__gurkFormation;
    if (typeof start === 'number') target.current = start;
    return () => window.removeEventListener('gurk:formation', on);
  }, [forms]);

  // scrolling gives the blocks a little spin
  const kick = useRef(0);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      kick.current = Math.max(-0.6, Math.min(0.6, kick.current + (y - last) * 0.0012));
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const spinY = useRef(0);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colour = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const f = forms[target.current];
    const dt = Math.min(delta, 1 / 30) * 60; // frame-rate independent easing
    const t = state.clock.elapsedTime;
    for (let i = 0; i < N; i++) {
      const k = 1 - Math.pow(1 - s.speed[i], dt);
      let dist = 0;
      for (let a = 0; a < 3; a++) {
        const j = i * 3 + a;
        const d = f.pos[j] - s.pos[j];
        dist += Math.abs(d);
        s.pos[j] += d * k;
        s.col[j] += (f.col[j] - s.col[j]) * k;
      }
      s.scale[i] += (f.scale[i] - s.scale[i]) * k;
      // blocks tumble while they travel, then settle square
      const spin = Math.min(dist, 3) * 0.9;
      s.rot[i * 3] += ((spin * Math.sin(s.phase[i])) - s.rot[i * 3]) * k;
      s.rot[i * 3 + 1] += ((spin * Math.cos(s.phase[i])) - s.rot[i * 3 + 1]) * k;

      let bob = Math.sin(t * 1.2 + s.phase[i]) * 0.035;
      if (target.current === WAVE && f.scale[i] === 1)
        bob += Math.sin(t * 1.6 + s.pos[i * 3] * 1.3) * 0.22 + Math.cos(t * 1.1 + s.pos[i * 3 + 2] * 1.1) * 0.18;
      dummy.position.set(s.pos[i * 3], s.pos[i * 3 + 1] + bob, s.pos[i * 3 + 2]);
      dummy.rotation.set(s.rot[i * 3], s.rot[i * 3 + 1], 0);
      dummy.scale.setScalar(Math.max(s.scale[i], 0.0001));
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      colour.setRGB(s.col[i * 3], s.col[i * 3 + 1], s.col[i * 3 + 2], THREE.SRGBColorSpace);
      mesh.current.setColorAt(i, colour);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;

    // gentle sway that follows the pointer
    const g = group.current;
    const px = state.pointer.x, py = state.pointer.y;
    kick.current *= Math.pow(0.92, dt);
    spinY.current += kick.current * 0.08 * dt + (SPIN.includes(target.current) ? 0.004 * dt : 0);
    const ry = Math.sin(t * 0.35) * 0.35 + px * 0.45 + spinY.current;
    g.rotation.y += (ry - g.rotation.y) * 0.05;
    const tiltX = target.current === WAVE ? 0.55 : 0;
    g.rotation.x += (-py * 0.25 + Math.sin(t * 0.27) * 0.06 + tiltX + kick.current * 0.4 - g.rotation.x) * 0.05;
  });

  // sit to the right on wide screens, above the text on phones
  const wide = size.width >= 900;
  const fit = Math.min(viewport.width / (wide ? 9 : 5.2), viewport.height / 6.2);
  const x = wide ? viewport.width * 0.24 : 0;
  const y = wide ? 0 : viewport.height * 0.22;

  return (
    <group position={[x, y, 0]} scale={fit}>
      <group ref={group}>
        <instancedMesh ref={mesh} args={[undefined, undefined, N]} frustumCulled={false}>
          <boxGeometry args={[0.25, 0.25, 0.25]} />
          <meshStandardMaterial roughness={0.38} metalness={0.08} />
        </instancedMesh>
      </group>
    </group>
  );
}

export default function Scene() {
  const [lite, setLite] = useState(() => document.documentElement.classList.contains('lite'));
  useEffect(() => {
    const on = () => setLite(document.documentElement.classList.contains('lite'));
    window.addEventListener('gurk:lite', on);
    return () => window.removeEventListener('gurk:lite', on);
  }, []);
  if (lite) return null;
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => document.documentElement.classList.add('scene-ready')}
    >
      <hemisphereLight args={['#f3eefe', '#2a2140', 1.15]} />
      <directionalLight position={[4, 6, 6]} intensity={2.1} />
      <pointLight position={[-5, -2, 4]} intensity={30} color="#a68bf5" />
      <Blocks />
    </Canvas>
  );
}
