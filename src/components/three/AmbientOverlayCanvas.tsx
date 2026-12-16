"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AmbientOverlayScene } from "@/components/three/AmbientOverlayScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function AmbientOverlayCanvas() {
  const [webglReady, setWebglReady] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setWebglReady(hasWebGLSupport());
  }, []);

  if (!webglReady || reducedMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 opacity-80 [&_*]:pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        style={{ pointerEvents: "none" }}
        camera={{ position: [0, 0, 4.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <AmbientOverlayScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
