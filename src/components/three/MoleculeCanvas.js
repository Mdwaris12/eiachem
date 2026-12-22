"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { ATOMS, BONDS, SCATTER_POSITIONS } from "./moleculeData";

/*
 * Animation timeline (seconds), repeated forever:
 * atoms fly in and bond, the molecule holds and rotates, then it breaks
 * apart and forms again.
 */
const CYCLE = 14;
const ASSEMBLE = 2.6;
const DISPERSE = 2.2;
const STAGGER = 0.09;
const BOND_RADIUS = 0.055;
const DOUBLE_BOND_OFFSET = 0.1;

const UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);

const easeOutCubic = (t) => 1 - (1 - t) ** 3;
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const smoothStep = (from, to, value) => {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
};

/**
 * Returns 0 (scattered) to 1 (in place) for an atom at a point in time.
 */
function getAssembly(elapsed, index) {
  const local = elapsed - index * STAGGER;
  if (local <= 0) return 0;

  const time = local % CYCLE;
  if (time < ASSEMBLE) return easeOutCubic(time / ASSEMBLE);
  if (time < CYCLE - DISPERSE) return 1;
  return 1 - easeInOutCubic((time - (CYCLE - DISPERSE)) / DISPERSE);
}

function Molecule() {
  const groupRef = useRef(null);
  const atomRefs = useRef([]);
  const bondRefs = useRef([]);

  const sphere = useMemo(() => new THREE.SphereGeometry(1, 48, 48), []);
  const cylinder = useMemo(() => new THREE.CylinderGeometry(1, 1, 1, 16), []);
  const targets = useMemo(() => ATOMS.map((atom) => new THREE.Vector3(...atom.position)), []);
  const scattered = useMemo(() => SCATTER_POSITIONS.map((position) => new THREE.Vector3(...position)), []);
  const current = useMemo(() => ATOMS.map(() => new THREE.Vector3()), []);
  const progress = useMemo(() => ATOMS.map(() => 0), []);

  // Two cylinders per double bond, one per single bond.
  const bondMeshes = useMemo(
    () =>
      BONDS.flatMap(([from, to, isDouble]) =>
        isDouble ? [{ from, to, side: 1 }, { from, to, side: -1 }] : [{ from, to, side: 0 }]
      ),
    []
  );

  const scratch = useMemo(
    () => ({
      direction: new THREE.Vector3(),
      middle: new THREE.Vector3(),
      offset: new THREE.Vector3(),
    }),
    []
  );

  useFrame((state, delta) => {
    const elapsed = state.clock.elapsedTime;
    const group = groupRef.current;
    if (!group) return;

    // Continuous rotation plus a gentle follow of the pointer.
    group.rotation.y += delta * 0.22;
    const targetTiltX = Math.sin(elapsed * 0.4) * 0.18 - state.pointer.y * 0.3;
    group.rotation.x += (targetTiltX - group.rotation.x) * 0.04;
    group.rotation.z += (state.pointer.x * 0.15 - group.rotation.z) * 0.04;

    // Atoms fly between their scattered and bonded positions.
    ATOMS.forEach((atom, index) => {
      const amount = getAssembly(elapsed, index);
      progress[index] = amount;
      current[index].lerpVectors(scattered[index], targets[index], amount);

      const mesh = atomRefs.current[index];
      if (mesh) {
        mesh.position.copy(current[index]);
        const pulse = 1 + Math.sin(elapsed * 2 + index) * 0.03;
        mesh.scale.setScalar(atom.radius * pulse * (0.6 + amount * 0.4));
      }
    });

    // Bonds stretch between the current atom positions and appear once atoms arrive.
    bondMeshes.forEach((bond, index) => {
      const mesh = bondRefs.current[index];
      if (!mesh) return;

      const start = current[bond.from];
      const end = current[bond.to];
      const visible = smoothStep(0.82, 1, Math.min(progress[bond.from], progress[bond.to]));

      scratch.direction.subVectors(end, start);
      const length = scratch.direction.length();
      scratch.direction.normalize();
      scratch.middle.addVectors(start, end).multiplyScalar(0.5);

      if (bond.side !== 0) {
        scratch.offset.crossVectors(scratch.direction, Z_AXIS).normalize();
        scratch.middle.addScaledVector(scratch.offset, DOUBLE_BOND_OFFSET * bond.side);
      }

      mesh.position.copy(scratch.middle);
      mesh.quaternion.setFromUnitVectors(UP, scratch.direction);
      const radius = (bond.side === 0 ? BOND_RADIUS : BOND_RADIUS * 0.7) * visible;
      mesh.scale.set(radius, length * visible, radius);
    });
  });

  return (
    <group ref={groupRef}>
      {ATOMS.map((atom, index) => (
        <mesh
          key={`atom-${index}`}
          ref={(mesh) => {
            atomRefs.current[index] = mesh;
          }}
          geometry={sphere}
        >
          <meshPhysicalMaterial
            color={atom.color}
            roughness={0.12}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </mesh>
      ))}

      {bondMeshes.map((bond, index) => (
        <mesh
          key={`bond-${index}`}
          ref={(mesh) => {
            bondRefs.current[index] = mesh;
          }}
          geometry={cylinder}
        >
          <meshStandardMaterial color="#d7f1e9" roughness={0.3} transparent opacity={0.9} />
        </mesh>
      ))}

      <Electron radius={3.4} speed={1.1} tilt={[1.1, 0.2, 0]} />
      <Electron radius={3.0} speed={-0.8} tilt={[-0.7, 0.9, 0.4]} />
    </group>
  );
}

/**
 * A small glowing particle orbiting the molecule on a faint ring.
 */
function Electron({ radius, speed, tilt }) {
  const pointRef = useRef(null);

  useFrame((state) => {
    const angle = state.clock.elapsedTime * speed;
    pointRef.current?.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
  });

  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.008, 8, 128]} />
        <meshBasicMaterial color="#60c0a8" transparent opacity={0.25} />
      </mesh>
      <mesh ref={pointRef}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color="#c6f26b" toneMapped={false} />
      </mesh>
    </group>
  );
}

/**
 * Slowly drifting background particles.
 */
function Particles({ count }) {
  const pointsRef = useRef(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const seed = Math.sin((index + 1) * 78.233) * 43758.5453;
      const random = (offset) => {
        const value = Math.sin(seed + offset) * 10000;
        return value - Math.floor(value);
      };
      array[index * 3] = (random(1) - 0.5) * 16;
      array[index * 3 + 1] = (random(2) - 0.5) * 9;
      array[index * 3 + 2] = (random(3) - 0.5) * 6 - 2;
    }
    return array;
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) pointsRef.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#60c0a8" size={0.035} transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

/**
 * Scales the scene down on narrow screens so the molecule always fits.
 */
function ResponsiveScale({ children }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    const scale = Math.min(Math.max(state.size.width / 620, 0.62), 1);
    groupRef.current?.scale.setScalar(scale);
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function MoleculeCanvas({ isActive = true, isCompact = false, onReady }) {
  return (
    <Canvas
      dpr={[1, isCompact ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 9], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={isActive ? "always" : "never"}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 5, 6]} intensity={1.6} />
      <pointLight position={[4, -2, 4]} intensity={18} color="#60c0a8" />
      <pointLight position={[-5, -3, -2]} intensity={10} color="#84b424" />

      {/* Studio lighting generated locally, so nothing is downloaded */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 6]} scale={[8, 3, 1]} />
        <Lightformer form="ring" intensity={2} color="#60c0a8" position={[-5, 0, 3]} scale={3} />
        <Lightformer form="rect" intensity={1.5} color="#84b424" position={[5, -3, 2]} scale={[4, 2, 1]} />
      </Environment>

      <ResponsiveScale>
        <Molecule />
      </ResponsiveScale>
      <Particles count={isCompact ? 90 : 180} />
    </Canvas>
  );
}