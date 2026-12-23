"use client";
import { useEffect, useRef } from "react";

export default function ParticleBackground({ count = 48 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const context = canvas.getContext("2d"); let frame; let visible = true; let width = 0; let height = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 }; const particles = Array.from({ length: reduced ? 16 : count }, (_, i) => ({ x: (i * 83) % 100, y: (i * 47) % 100, vx: ((i % 3) - 1) * .012, vy: ((i % 5) - 2) * .008, r: 1 + (i % 3) * .45 }));
    const resize = () => { const dpr = Math.min(window.devicePixelRatio || 1, 1.5); width = canvas.clientWidth; height = canvas.clientHeight; canvas.width = width * dpr; canvas.height = height * dpr; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const move = (event) => { const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; };
    const draw = () => { context.clearRect(0, 0, width, height); particles.forEach((p, i) => { const x = p.x / 100 * width; const y = p.y / 100 * height; const dx = pointer.x - x; const dy = pointer.y - y; const distance = Math.hypot(dx, dy); if (!reduced && distance < 160) { p.x -= dx / Math.max(distance, 1) * .025; p.y -= dy / Math.max(distance, 1) * .025; } if (!reduced) { p.x = (p.x + p.vx + 100) % 100; p.y = (p.y + p.vy + 100) % 100; } context.fillStyle = "rgba(196,181,253,.42)"; context.beginPath(); context.arc(x, y, p.r, 0, Math.PI * 2); context.fill(); for (let j = i + 1; j < particles.length; j++) { const other = particles[j]; const ox = other.x / 100 * width; const oy = other.y / 100 * height; const gap = Math.hypot(ox - x, oy - y); if (gap < 105) { context.strokeStyle = `rgba(167,139,250,${(1 - gap / 105) * .12})`; context.beginPath(); context.moveTo(x, y); context.lineTo(ox, oy); context.stroke(); } } }); if (visible && !reduced) frame = requestAnimationFrame(draw); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && !reduced) draw(); else cancelAnimationFrame(frame); }, { threshold: 0 }); observer.observe(canvas); resize(); window.addEventListener("resize", resize); window.addEventListener("pointermove", move, { passive: true }); draw(); return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, [count]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />;
}
