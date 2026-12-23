"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function Sculpture({ lowPower = false }) {
  const group = useRef(null);
  useFrame((state) => { if (!group.current) return; group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.22, 0.04); group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.38 + state.clock.elapsedTime * 0.08, 0.04); });
  return <group ref={group} scale={lowPower ? .95 : 1.15}><Float speed={lowPower ? .5 : 1.1} rotationIntensity={lowPower ? .12 : .35} floatIntensity={lowPower ? .2 : .6}><mesh rotation={[0.4, 0.2, 0.25]}><icosahedronGeometry args={[1.25, lowPower ? 1 : 2]} /><MeshTransmissionMaterial backside thickness={.35} roughness={.18} chromaticAberration={lowPower ? .02 : .08} anisotropy={.25} color="#a78bfa" transmission={.72} ior={1.32} /></mesh><mesh rotation={[-.2, .55, 0]} scale={.7}><torusKnotGeometry args={[1.1, .055, lowPower ? 48 : 96, 12, 2, 3]} /><meshStandardMaterial color="#f5f3ee" metalness={.9} roughness={.22} emissive="#5b21b6" emissiveIntensity={.22} /></mesh></Float></group>;
}

export default function HeroScene() {
  const [lowPower, setLowPower] = useState(false);
  useEffect(() => { setLowPower(window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches); }, []);
  return <Canvas dpr={lowPower ? 1 : [1, 1.5]} camera={{ position: [0, 0, 4.6], fov: 35 }} gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }} fallback={<div className="h-full w-full rounded-full bg-violet-300/10" />}><ambientLight intensity={.7} /><directionalLight position={[3, 4, 4]} intensity={2.2} color="#f5f3ee" /><pointLight position={[-3, -2, 2]} intensity={5} color="#8b5cf6" /><Sculpture lowPower={lowPower} /><Sparkles count={lowPower ? 10 : 28} scale={4.5} size={1.5} speed={lowPower ? .05 : .18} color="#c4b5fd" noise={.8} /></Canvas>;
}
