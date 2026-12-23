"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
export default function MagneticButton({ children, strength = 18, className = "", ...props }) { const ref = useRef(null); const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 }); const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 }); const move = (e) => { const box = ref.current?.getBoundingClientRect(); if (!box) return; x.set((e.clientX - (box.left + box.width / 2)) / box.width * strength); y.set((e.clientY - (box.top + box.height / 2)) / box.height * strength); }; return <motion.a ref={ref} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x, y }} className={className} {...props}>{children}</motion.a>; }
