"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function Scene() {
  const pointsRef = useRef<THREE.Points>(null);
  const { viewport, mouse } = useThree();

  // Create a cinematic particle system
  const count = 3000;
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Spherical distribution with some noise
      const radius = 4 + Math.random() * 2;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Monochrome palette (grays/whites) with tiny hints of blue/red
      const mixedColor = color.setHSL(0, 0, Math.random() * 0.5 + 0.2);
      if (Math.random() > 0.95) {
        mixedColor.setHSL(0.6, 0.5, 0.5); // hint of blue
      } else if (Math.random() > 0.95) {
        mixedColor.setHSL(0.0, 0.5, 0.5); // hint of red
      }

      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }

    return [positions, colors];
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [positions, colors]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();

    // Slow rotation
    pointsRef.current.rotation.y = time * 0.05;
    pointsRef.current.rotation.x = time * 0.02;

    // React to mouse movement (subtle parallax)
    const targetX = (mouse.x * viewport.width) / 10;
    const targetY = (mouse.y * viewport.height) / 10;

    pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.02;
    pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.02;

    // React to scroll (assume global scroll progress can be read, but keep it simple here)
    const scrollY = window.scrollY;
    pointsRef.current.position.z = Math.sin(scrollY * 0.001) * 2;
  });

  return (
    <>
      <fog attach="fog" args={["#000000", 2, 10]} />
      <points ref={pointsRef} geometry={geometry} material={material} />
    </>
  );
}
