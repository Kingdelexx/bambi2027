"use client";

import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CalabashScene } from "@/components/three/CalabashScene";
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

export function CalabashCanvas({ className = "" }: { className?: string }) {
  const [webglReady, setWebglReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hasWebGLSupport()) return;
    setIsMobile(window.innerWidth < 768);
    // Let the book cover and typography paint first before initializing WebGL
    const timer = window.setTimeout(() => setWebglReady(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  if (!webglReady) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <div className="h-40 w-40 rounded-full border border-[#D9A441]/30 bg-radial from-[#D9A441]/10 to-transparent" />
      </div>
    );
  }

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.65]}
        camera={{ position: [0, 0.1, 4.4], fov: 40 }}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      >
        <CalabashScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
