"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface CalabashSceneProps {
  reducedMotion: boolean;
}

interface FloatingPetalData {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
  swayOffset: number;
  colorIndex: number;
}

/**
 * Generates a procedural carved calabash texture inspired by traditional
 * Nigerian / Yoruba gourd pyrography (warm ochre, burnt umber & geometric bands).
 */
function createCarvedCalabashTextures(size = 1024): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = size;
  const height = size;
  const scale = size / 1024;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext("2d")!;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, "#4a2511");
  grad.addColorStop(0.18, "#c9853b");
  grad.addColorStop(0.55, "#d89648");
  grad.addColorStop(0.88, "#b7702a");
  grad.addColorStop(1, "#5c2f14");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, width, height);

  const grainCount = Math.round(600 * scale);
  for (let i = 0; i < grainCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = (Math.random() * 2 + 0.5) * scale;
    ctx.fillStyle = `rgba(74, 37, 17, ${Math.random() * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const bands = [180, 220, 420, 460, 740, 780].map((v) => v * scale);
  bands.forEach((y, idx) => {
    ctx.strokeStyle = "#361809";
    ctx.lineWidth = (idx % 2 === 0 ? 6 : 3) * scale;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();

    bCtx.strokeStyle = "#303030";
    bCtx.lineWidth = (idx % 2 === 0 ? 7 : 4) * scale;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(width, y);
    bCtx.stroke();
  });

  const step = 64 * scale;
  ctx.strokeStyle = "#2f1407";
  ctx.lineWidth = 4 * scale;
  bCtx.strokeStyle = "#262626";
  bCtx.lineWidth = 5 * scale;

  for (let x = 0; x < width; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 220 * scale);
    ctx.lineTo(x + step / 2, 420 * scale);
    ctx.lineTo(x + step, 220 * scale);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(x, 220 * scale);
    bCtx.lineTo(x + step / 2, 420 * scale);
    bCtx.lineTo(x + step, 220 * scale);
    bCtx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + step / 2, 475 * scale);
    ctx.lineTo(x + step, 600 * scale);
    ctx.lineTo(x + step / 2, 725 * scale);
    ctx.lineTo(x, 600 * scale);
    ctx.closePath();
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(x + step / 2, 475 * scale);
    bCtx.lineTo(x + step, 600 * scale);
    bCtx.lineTo(x + step / 2, 725 * scale);
    bCtx.lineTo(x, 600 * scale);
    bCtx.closePath();
    bCtx.stroke();

    ctx.fillStyle = "#e6b85c";
    ctx.beginPath();
    ctx.arc(x + step / 2, 600 * scale, 7 * scale, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, bumpMap };
}

function createCalabashGeometry(scale = 1): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.01 * scale, -1.05 * scale),
    new THREE.Vector2(0.32 * scale, -1.0 * scale),
    new THREE.Vector2(0.72 * scale, -0.78 * scale),
    new THREE.Vector2(0.95 * scale, -0.35 * scale),
    new THREE.Vector2(0.92 * scale, 0.1 * scale),
    new THREE.Vector2(0.64 * scale, 0.48 * scale),
    new THREE.Vector2(0.3 * scale, 0.78 * scale),
    new THREE.Vector2(0.22 * scale, 1.05 * scale),
    new THREE.Vector2(0.26 * scale, 1.28 * scale),
    new THREE.Vector2(0.34 * scale, 1.42 * scale),
    new THREE.Vector2(0.28 * scale, 1.44 * scale),
    new THREE.Vector2(0.18 * scale, 1.2 * scale),
  ];
  return new THREE.LatheGeometry(points, 48);
}

function createPalmLeafGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(0.28, 0.7, 0.04, 1.6);
  shape.quadraticCurveTo(-0.24, 0.7, 0, 0);

  const geom = new THREE.ShapeGeometry(shape, 12);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const x = pos.getX(i);
    pos.setZ(i, -Math.pow(y, 1.8) * 0.18 + Math.abs(x) * 0.14);
  }
  geom.computeVertexNormals();
  return geom;
}

function createCurvedPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.16, 0.12, 0.2, 0.36, 0, 0.52);
  shape.bezierCurveTo(-0.2, 0.36, -0.16, 0.12, 0, 0);

  const geom = new THREE.ShapeGeometry(shape, 10);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const x = pos.getX(i);
    // Gentle cup curvature like a real rose/hibiscus petal
    pos.setZ(i, Math.sin(y * Math.PI * 1.4) * 0.07 - x * x * 0.35);
  }
  geom.computeVertexNormals();
  return geom;
}

function BotanicalFlower({
  position,
  rotation,
  scale = 1,
  petalGeometry,
  petalMaterial,
  centerGeometry,
  centerMaterial,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
  petalGeometry: THREE.BufferGeometry;
  petalMaterial: THREE.Material;
  centerGeometry: THREE.BufferGeometry;
  centerMaterial: THREE.Material;
}) {
  const petalAngles = [0, 1, 2, 3, 4];

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {petalAngles.map((idx) => (
        <group key={idx} rotation={[0, 0, (idx * Math.PI * 2) / 5]}>
          <mesh
            geometry={petalGeometry}
            material={petalMaterial}
            rotation={[-0.38, 0, 0]}
          />
        </group>
      ))}
      <mesh
        geometry={centerGeometry}
        material={centerMaterial}
        position={[0, 0, 0.04]}
      />
    </group>
  );
}

export function CalabashScene({ reducedMotion }: CalabashSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const floatingCharmsRef = useRef<THREE.Group>(null);
  const petalsGroupRef = useRef<THREE.Group>(null);
  const { pointer, camera, viewport } = useThree();

  const isNarrow = viewport.width < 3.0;
  const spreadX = Math.max(0.75, viewport.width * 0.38);
  const spreadY = Math.max(1.05, viewport.height * 0.38);

  const floatingPetals = useMemo<FloatingPetalData[]>(() => {
    const items: FloatingPetalData[] = [];
    for (let i = 0; i < 18; i++) {
      // Normalized [-1, 1] coordinates so petals always stay inside viewport
      const nx = (((i * 0.6180339) % 1) * 2 - 1);
      const ny = (((i * 0.381966) % 1) * 2 - 1);
      items.push({
        position: [nx, ny, ((i * 0.37) % 1.4) - 0.5],
        rotation: [i * 0.6, i * 0.9, i * 0.4],
        scale: 0.34 + (i % 4) * 0.08,
        speed: 0.26 + (i % 5) * 0.07,
        swayOffset: i * 1.1,
        colorIndex: i % 3,
      });
    }
    return items;
  }, []);

  const resources = useMemo(() => {
    const texSize =
      typeof window !== "undefined" && window.innerWidth < 768 ? 512 : 1024;
    const { map, bumpMap } = createCarvedCalabashTextures(texSize);
    const mainGourdGeom = createCalabashGeometry(1.0);
    const smallGourdGeom = createCalabashGeometry(0.62);
    const miniGourdGeom = createCalabashGeometry(0.24);
    const neckRingGeom = new THREE.TorusGeometry(0.25, 0.025, 16, 48);
    const palmGeom = createPalmLeafGeometry();
    const petalGeom = createCurvedPetalGeometry();
    const flowerCenterGeom = new THREE.SphereGeometry(0.065, 16, 16);

    const gourdMaterial = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.025,
      roughness: 0.48,
      metalness: 0.08,
    });

    const raffiaMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D9A441"),
      roughness: 0.55,
      metalness: 0.25,
    });

    const palmMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#075C32"),
      roughness: 0.55,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    const petalMaterials = [
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#E9A1B8"),
        roughness: 0.58,
        metalness: 0.04,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#FFFDF7"),
        roughness: 0.5,
        metalness: 0.04,
        side: THREE.DoubleSide,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#A83858"),
        roughness: 0.55,
        metalness: 0.06,
        side: THREE.DoubleSide,
      }),
    ];

    const particleCount = 65;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: new THREE.Color("#D9A441"),
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });

    return {
      map,
      bumpMap,
      mainGourdGeom,
      smallGourdGeom,
      miniGourdGeom,
      neckRingGeom,
      palmGeom,
      petalGeom,
      flowerCenterGeom,
      gourdMaterial,
      raffiaMaterial,
      palmMaterial,
      petalMaterials,
      particleGeom,
      particleMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.map.dispose();
      resources.bumpMap.dispose();
      resources.mainGourdGeom.dispose();
      resources.smallGourdGeom.dispose();
      resources.miniGourdGeom.dispose();
      resources.neckRingGeom.dispose();
      resources.palmGeom.dispose();
      resources.petalGeom.dispose();
      resources.flowerCenterGeom.dispose();
      resources.gourdMaterial.dispose();
      resources.raffiaMaterial.dispose();
      resources.palmMaterial.dispose();
      resources.petalMaterials.forEach((m) => m.dispose());
      resources.particleGeom.dispose();
      resources.particleMat.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const t = state.clock.getElapsedTime();

    // Soft romantic camera drift + restrained pointer parallax
    const camTargetX = Math.sin(t * 0.22) * 0.16 + pointer.x * 0.18;
    const camTargetY = 0.1 + Math.cos(t * 0.18) * 0.09 + pointer.y * 0.12;
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      camTargetX,
      Math.min(delta * 1.8, 0.08)
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      camTargetY,
      Math.min(delta * 1.8, 0.08)
    );
    camera.lookAt(0, 0, 0);

    if (groupRef.current) {
      const targetRotY = pointer.x * 0.22 + Math.sin(t * 0.28) * 0.14;
      const targetRotX = -pointer.y * 0.1 + Math.cos(t * 0.22) * 0.04;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(delta * 2.5, 0.1)
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(delta * 2.5, 0.1)
      );
      groupRef.current.position.y = Math.sin(t * 0.55) * 0.08;
    }

    // Gentle floating calabash-inspired charms
    if (floatingCharmsRef.current) {
      floatingCharmsRef.current.children.forEach((child, idx) => {
        child.position.y += Math.sin(t * 0.65 + idx * 1.7) * 0.0008;
        child.rotation.y = t * (0.18 + idx * 0.05);
        child.rotation.z = Math.sin(t * 0.4 + idx) * 0.18;
      });
    }

    // Gentle floating botanical petals scaled to current viewport
    if (petalsGroupRef.current) {
      petalsGroupRef.current.children.forEach((petal, idx) => {
        const meta = floatingPetals[idx];
        if (!meta) return;
        const baseX = meta.position[0] * spreadX * 1.08;
        const baseY = meta.position[1] * spreadY * 1.08;
        petal.position.y =
          baseY + Math.sin(t * meta.speed + meta.swayOffset) * 0.26;
        petal.position.x =
          baseX + Math.cos(t * meta.speed * 0.8 + meta.swayOffset) * 0.16;
        petal.rotation.x = meta.rotation[0] + Math.sin(t * 0.45 + idx) * 0.35;
        petal.rotation.z = meta.rotation[2] + t * 0.14 * (idx % 2 === 0 ? 1 : -1);
      });
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025;
    }
  });

  return (
    <>
      <ambientLight intensity={0.88} color="#FFFDF7" />
      <directionalLight position={[4, 5, 5]} intensity={1.35} color="#FFEED6" />
      <directionalLight
        position={[-4, 2, -2]}
        intensity={0.55}
        color="#E9A1B8"
      />
      <pointLight position={[0, -2, 3]} intensity={0.45} color="#D9A441" />

      <group
        ref={groupRef}
        position={isNarrow ? [0, 0.92, -0.3] : [0, -0.15, 0]}
        scale={isNarrow ? 0.56 : 1}
      >
        {/* Primary Carved Calabash */}
        <group position={[0.35, 0, 0]} rotation={[0.05, 0.2, -0.1]}>
          <mesh
            geometry={resources.mainGourdGeom}
            material={resources.gourdMaterial}
          />
          <mesh
            geometry={resources.neckRingGeom}
            material={resources.raffiaMaterial}
            position={[0, 1.0, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>

        {/* Companion Smaller Calabash */}
        <group position={[-0.95, -0.32, 0.22]} rotation={[0.08, -0.35, 0.24]}>
          <mesh
            geometry={resources.smallGourdGeom}
            material={resources.gourdMaterial}
          />
          <mesh
            geometry={resources.neckRingGeom}
            material={resources.raffiaMaterial}
            position={[0, 0.62, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[0.62, 0.62, 0.62]}
          />
        </group>

        {/* Tropical Palm Fronds */}
        <group position={[1.35, 0.65, -0.5]} rotation={[0.2, -0.3, -0.75]}>
          <mesh
            geometry={resources.palmGeom}
            material={resources.palmMaterial}
            scale={1.15}
          />
          <mesh
            geometry={resources.palmGeom}
            material={resources.palmMaterial}
            rotation={[0, 0, 0.36]}
            scale={0.92}
          />
          <mesh
            geometry={resources.palmGeom}
            material={resources.palmMaterial}
            rotation={[0, 0, -0.34]}
            scale={0.88}
          />
        </group>

        <group position={[-1.45, 0.55, -0.5]} rotation={[0.15, 0.4, 0.82]}>
          <mesh
            geometry={resources.palmGeom}
            material={resources.palmMaterial}
            scale={1.0}
          />
          <mesh
            geometry={resources.palmGeom}
            material={resources.palmMaterial}
            rotation={[0, 0, 0.35]}
            scale={0.82}
          />
        </group>

        {/* Delicate 3D Botanical Flowers */}
        <BotanicalFlower
          position={isNarrow ? [-1.15, 0.3, 0.4] : [-1.55, -0.95, 0.45]}
          rotation={[0.25, 0.35, 0.1]}
          scale={0.78}
          petalGeometry={resources.petalGeom}
          petalMaterial={resources.petalMaterials[0]}
          centerGeometry={resources.flowerCenterGeom}
          centerMaterial={resources.raffiaMaterial}
        />
        <BotanicalFlower
          position={isNarrow ? [1.2, 0.45, 0.4] : [1.5, -0.8, 0.5]}
          rotation={[-0.2, -0.4, -0.15]}
          scale={0.7}
          petalGeometry={resources.petalGeom}
          petalMaterial={resources.petalMaterials[1]}
          centerGeometry={resources.flowerCenterGeom}
          centerMaterial={resources.raffiaMaterial}
        />
        <BotanicalFlower
          position={isNarrow ? [0.0, -3.7, 0.4] : [1.75, 0.35, -0.25]}
          rotation={[0.3, -0.25, 0.2]}
          scale={0.65}
          petalGeometry={resources.petalGeom}
          petalMaterial={resources.petalMaterials[2]}
          centerGeometry={resources.flowerCenterGeom}
          centerMaterial={resources.raffiaMaterial}
        />
      </group>

      {/* Floating Calabash-Inspired Mini Charms (Responsive framing) */}
      <group ref={floatingCharmsRef}>
        <mesh
          geometry={resources.miniGourdGeom}
          material={resources.gourdMaterial}
          position={[-spreadX * 0.88, spreadY * 0.78, 0.15]}
          rotation={[0.3, 0.4, -0.2]}
        />
        <mesh
          geometry={resources.miniGourdGeom}
          material={resources.gourdMaterial}
          position={[spreadX * 0.88, -spreadY * 0.78, 0.15]}
          rotation={[-0.2, -0.5, 0.25]}
        />
      </group>

      {/* Floating Botanical Petals */}
      <group ref={petalsGroupRef}>
        {floatingPetals.map((petal, idx) => (
          <mesh
            key={`petal-${idx}`}
            geometry={resources.petalGeom}
            material={resources.petalMaterials[petal.colorIndex]}
            position={[
              petal.position[0] * spreadX * 1.08,
              petal.position[1] * spreadY * 1.08,
              petal.position[2],
            ]}
            rotation={petal.rotation}
            scale={petal.scale}
          />
        ))}
      </group>

      <points
        ref={particlesRef}
        geometry={resources.particleGeom}
        material={resources.particleMat}
      />
    </>
  );
}
