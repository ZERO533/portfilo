"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function NeuralField() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const { positions, linePositions } = useMemo(() => {
    const nodes = Array.from({ length: 76 }, () => {
      const radius = 2.4 + Math.random() * 2.2;
      const angle = Math.random() * Math.PI * 2;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4.2,
        Math.sin(angle) * radius
      );
    });

    const nodePositions = new Float32Array(nodes.length * 3);
    nodes.forEach((node, index) => node.toArray(nodePositions, index * 3));

    const links: number[] = [];
    nodes.forEach((node, index) => {
      for (let next = index + 1; next < nodes.length; next += 1) {
        if (node.distanceTo(nodes[next]) < 1.45) {
          links.push(node.x, node.y, node.z, nodes[next].x, nodes[next].y, nodes[next].z);
        }
      }
    });

    return {
      positions: nodePositions,
      linePositions: new Float32Array(links)
    };
  }, []);

  useFrame(({ clock, pointer: mouse }) => {
    pointer.current.x += (mouse.x - pointer.current.x) * 0.04;
    pointer.current.y += (mouse.y - pointer.current.y) * 0.04;
    const elapsed = clock.getElapsedTime();
    const rotationY = elapsed * 0.035 + pointer.current.x * 0.16;
    const rotationX = pointer.current.y * 0.08;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = rotationY;
      pointsRef.current.rotation.x = rotationX;
    }

    if (linesRef.current) {
      linesRef.current.rotation.y = rotationY;
      linesRef.current.rotation.x = rotationX;
    }
  });

  return (
    <group>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#00E5FF" transparent opacity={0.28} />
      </lineSegments>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#FFFFFF" size={0.045} transparent opacity={0.88} sizeAttenuation />
      </points>
    </group>
  );
}

export function NeuralNetwork() {
  return (
    <div className="absolute inset-0 h-full w-full" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 7.5], fov: 55 }} dpr={[1, 1.6]}>
        <color attach="background" args={["#050816"]} />
        <fog attach="fog" args={["#050816", 7, 13]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 4]} color="#00E5FF" intensity={4.5} />
        <pointLight position={[-4, -2, 3]} color="#7C3AED" intensity={3.2} />
        <NeuralField />
      </Canvas>
    </div>
  );
}
