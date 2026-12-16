"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface AmbientOverlaySceneProps {
  reducedMotion: boolean;
}

interface DrifterMeta {
  nx: number;
  ny: number;
  nz: number;
  scale: number;
  speed: number;
  phase: number;
  colorIndex: number;
}

function createMiniCalabashGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0.01, -0.26),
    new THREE.Vector2(0.09, -0.24),
    new THREE.Vector2(0.19, -0.17),
    new THREE.Vector2(0.24, -0.07),
    new THREE.Vector2(0.22, 0.04),
    new THREE.Vector2(0.14, 0.14),
    new THREE.Vector2(0.06, 0.22),
    new THREE.Vector2(0.08, 0.31),
    new THREE.Vector2(0.05, 0.34),
  ];
  return new THREE.LatheGeometry(points, 28);
}

function createPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.13, 0.1, 0.16, 0.3, 0, 0.44);
  shape.bezierCurveTo(-0.16, 0.3, -0.13, 0.1, 0, 0);

  const geom = new THREE.ShapeGeometry(shape, 8);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const x = pos.getX(i);
    pos.setZ(i, Math.sin(y * Math.PI * 1.4) * 0.05 - x * x * 0.28);
  }
  geom.computeVertexNormals();
  return geom;
}

function createHeartGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.22);
  shape.bezierCurveTo(0.02, -0.24, 0.28, -0.05, 0.28, 0.14);
  shape.bezierCurveTo(0.28, 0.28, 0.12, 0.34, 0, 0.2);
  shape.bezierCurveTo(-0.12, 0.34, -0.28, 0.28, -0.28, 0.14);
  shape.bezierCurveTo(-0.28, -0.05, -0.02, -0.24, 0, -0.22);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.022,
    bevelSegments: 4,
    curveSegments: 16,
  });
  geom.center();
  return geom;
}

function createMiniCalabashTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#5c2f14");
  grad.addColorStop(0.5, "#d89648");
  grad.addColorStop(1, "#5c2f14");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "#361809";
  ctx.lineWidth = 3;
  [70, 128, 185].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function AmbientOverlayScene({
  reducedMotion,
}: AmbientOverlaySceneProps) {
  const charmsRef = useRef<THREE.Group>(null);
  const heartsRef = useRef<THREE.Group>(null);
  const flowersRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const spreadX = Math.max(0.85, viewport.width * 0.44);
  const spreadY = Math.max(1.2, viewport.height * 0.44);

  const charmMetas = useMemo<DrifterMeta[]>(
    () => [
      { nx: -0.92, ny: 0.72, nz: -0.2, scale: 0.75, speed: 0.32, phase: 0.2, colorIndex: 0 },
      { nx: 0.92, ny: 0.35, nz: -0.1, scale: 0.68, speed: 0.28, phase: 1.8, colorIndex: 0 },
      { nx: -0.9, ny: -0.42, nz: -0.15, scale: 0.7, speed: 0.3, phase: 3.1, colorIndex: 0 },
      { nx: 0.9, ny: -0.78, nz: -0.2, scale: 0.72, speed: 0.26, phase: 4.5, colorIndex: 0 },
    ],
    []
  );

  const heartMetas = useMemo<DrifterMeta[]>(
    () => [
      { nx: -0.78, ny: 0.56, nz: 0.05, scale: 0.36, speed: 0.28, phase: 0.7, colorIndex: 0 },
      { nx: 0.8, ny: -0.54, nz: 0.08, scale: 0.32, speed: 0.24, phase: 2.3, colorIndex: 1 },
      { nx: 0.76, ny: 0.62, nz: 0.02, scale: 0.28, speed: 0.3, phase: 3.9, colorIndex: 2 },
      { nx: -0.82, ny: -0.6, nz: 0.04, scale: 0.3, speed: 0.26, phase: 5.1, colorIndex: 0 },
    ],
    []
  );

  const flowerMetas = useMemo<DrifterMeta[]>(
    () => [
      { nx: 0.88, ny: 0.82, nz: 0.1, scale: 0.42, speed: 0.24, phase: 0.5, colorIndex: 0 },
      { nx: -0.88, ny: 0.15, nz: 0.1, scale: 0.38, speed: 0.27, phase: 2.1, colorIndex: 1 },
      { nx: 0.9, ny: -0.25, nz: 0.1, scale: 0.36, speed: 0.22, phase: 3.7, colorIndex: 2 },
      { nx: -0.86, ny: -0.82, nz: 0.1, scale: 0.4, speed: 0.25, phase: 5.0, colorIndex: 0 },
    ],
    []
  );

  const petalMetas = useMemo<DrifterMeta[]>(() => {
    const list: DrifterMeta[] = [];
    for (let i = 0; i < 14; i++) {
      const nx = ((i * 0.6180339) % 1) * 2 - 1;
      const ny = ((i * 0.381966) % 1) * 2 - 1;
      list.push({
        nx,
        ny,
        nz: ((i * 0.29) % 0.8) - 0.3,
        scale: 0.22 + (i % 3) * 0.07,
        speed: 0.22 + (i % 4) * 0.06,
        phase: i * 1.2,
        colorIndex: i % 3,
      });
    }
    return list;
  }, []);

  const resources = useMemo(() => {
    const gourdTex = createMiniCalabashTexture();
    const gourdGeom = createMiniCalabashGeometry();
    const heartGeom = createHeartGeometry();
    const petalGeom = createPetalGeometry();
    const centerGeom = new THREE.SphereGeometry(0.055, 12, 12);

    const heartMats = [
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#C81724"),
        roughness: 0.32,
        metalness: 0.22,
        transparent: true,
        opacity: 0.78,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#E9A1B8"),
        roughness: 0.35,
        metalness: 0.18,
        transparent: true,
        opacity: 0.82,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#D9A441"),
        roughness: 0.3,
        metalness: 0.42,
        transparent: true,
        opacity: 0.82,
      }),
    ];

    const gourdMat = new THREE.MeshStandardMaterial({
      map: gourdTex,
      roughness: 0.5,
      metalness: 0.1,
      transparent: true,
      opacity: 0.82,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#D9A441"),
      roughness: 0.4,
      metalness: 0.35,
      transparent: true,
      opacity: 0.85,
    });

    const petalMats = [
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#E9A1B8"),
        roughness: 0.55,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#FFFDF7"),
        roughness: 0.5,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      }),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#A83858"),
        roughness: 0.55,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      }),
    ];

    return {
      gourdTex,
      gourdGeom,
      heartGeom,
      petalGeom,
      centerGeom,
      gourdMat,
      goldMat,
      heartMats,
      petalMats,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.gourdTex.dispose();
      resources.gourdGeom.dispose();
      resources.heartGeom.dispose();
      resources.petalGeom.dispose();
      resources.centerGeom.dispose();
      resources.gourdMat.dispose();
      resources.goldMat.dispose();
      resources.heartMats.forEach((m) => m.dispose());
      resources.petalMats.forEach((m) => m.dispose());
    };
  }, [resources]);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (charmsRef.current) {
      charmsRef.current.children.forEach((child, idx) => {
        const meta = charmMetas[idx];
        if (!meta) return;
        child.position.x = meta.nx * spreadX + Math.sin(t * meta.speed + meta.phase) * 0.08;
        child.position.y = meta.ny * spreadY + Math.cos(t * meta.speed + meta.phase) * 0.14;
        child.rotation.y = t * 0.25 + meta.phase;
        child.rotation.z = Math.sin(t * 0.4 + meta.phase) * 0.2;
      });
    }

    if (heartsRef.current) {
      heartsRef.current.children.forEach((heart, idx) => {
        const meta = heartMetas[idx];
        if (!meta) return;
        heart.position.x = meta.nx * spreadX + Math.cos(t * meta.speed + meta.phase) * 0.1;
        heart.position.y = meta.ny * spreadY + Math.sin(t * meta.speed + meta.phase) * 0.16;
        heart.rotation.y = Math.sin(t * 0.45 + meta.phase) * 0.55;
        heart.rotation.z = Math.cos(t * 0.35 + meta.phase) * 0.14;
      });
    }

    if (flowersRef.current) {
      flowersRef.current.children.forEach((flower, idx) => {
        const meta = flowerMetas[idx];
        if (!meta) return;
        flower.position.x = meta.nx * spreadX + Math.cos(t * meta.speed + meta.phase) * 0.08;
        flower.position.y = meta.ny * spreadY + Math.sin(t * meta.speed + meta.phase) * 0.14;
        flower.rotation.z = Math.sin(t * 0.3 + meta.phase) * 0.35;
      });
    }

    if (petalsRef.current) {
      petalsRef.current.children.forEach((petal, idx) => {
        const meta = petalMetas[idx];
        if (!meta) return;
        petal.position.x = meta.nx * spreadX + Math.cos(t * meta.speed + meta.phase) * 0.2;
        petal.position.y = meta.ny * spreadY + Math.sin(t * meta.speed + meta.phase) * 0.25;
        petal.rotation.x = meta.phase + Math.sin(t * 0.45 + idx) * 0.4;
        petal.rotation.z = meta.phase + t * 0.15 * (idx % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#FFFDF7" />
      <directionalLight position={[3, 4, 5]} intensity={1.15} color="#FFEED6" />

      {/* Smaller Floating Calabash-Inspired 3D Objects along page margins */}
      <group ref={charmsRef}>
        {charmMetas.map((meta, idx) => (
          <mesh
            key={`ambient-calabash-${idx}`}
            geometry={resources.gourdGeom}
            material={resources.gourdMat}
            position={[meta.nx * spreadX, meta.ny * spreadY, meta.nz]}
            scale={meta.scale}
          />
        ))}
      </group>

      {/* Floating 3D Love Hearts */}
      <group ref={heartsRef}>
        {heartMetas.map((meta, idx) => (
          <mesh
            key={`ambient-heart-${idx}`}
            geometry={resources.heartGeom}
            material={resources.heartMats[meta.colorIndex]}
            position={[meta.nx * spreadX, meta.ny * spreadY, meta.nz]}
            scale={meta.scale}
          />
        ))}
      </group>

      {/* Delicate 3D Botanical Flowers along page margins */}
      <group ref={flowersRef}>
        {flowerMetas.map((meta, idx) => (
          <group
            key={`ambient-flower-${idx}`}
            position={[meta.nx * spreadX, meta.ny * spreadY, meta.nz]}
            scale={meta.scale}
          >
            {[0, 1, 2, 3, 4].map((pIdx) => (
              <group key={pIdx} rotation={[0, 0, (pIdx * Math.PI * 2) / 5]}>
                <mesh
                  geometry={resources.petalGeom}
                  material={resources.petalMats[meta.colorIndex]}
                  rotation={[-0.35, 0, 0]}
                />
              </group>
            ))}
            <mesh
              geometry={resources.centerGeom}
              material={resources.goldMat}
              position={[0, 0, 0.03]}
            />
          </group>
        ))}
      </group>

      {/* Subtle Floating Petals across all pages */}
      <group ref={petalsRef}>
        {petalMetas.map((meta, idx) => (
          <mesh
            key={`ambient-petal-${idx}`}
            geometry={resources.petalGeom}
            material={resources.petalMats[meta.colorIndex]}
            position={[meta.nx * spreadX, meta.ny * spreadY, meta.nz]}
            scale={meta.scale}
          />
        ))}
      </group>
    </>
  );
}
