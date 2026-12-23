"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { GRAPHICS_QUALITY, getInitialGraphicsQuality } from "@/lib/graphics";

const shapes = ["orbital", "knot", "wave"];
const colors = ["#a78bfa", "#d8b4fe", "#c4b5fd", "#f5f3ee"];

export default function InteractiveGraphicsLab() {
  const canvasRef = useRef(null);
  const [shape, setShape] = useState("orbital");
  const [color, setColor] = useState(colors[0]);
  const [speed, setSpeed] = useState(1);
  const [complexity, setComplexity] = useState(2);
  const [quality, setQuality] = useState("medium");
  const [playing, setPlaying] = useState(true);

  useEffect(() => setQuality(getInitialGraphicsQuality()), []);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    const settings = GRAPHICS_QUALITY[quality];
    let frame;
    let angle = 0;
    let visible = true;
    const resize = () => { const ratio = Math.min(window.devicePixelRatio || 1, settings.dpr); canvas.width = canvas.clientWidth * ratio; canvas.height = canvas.clientHeight * ratio; context.setTransform(ratio, 0, 0, ratio, 0, 0); };
    const draw = () => {
      const width = canvas.clientWidth; const height = canvas.clientHeight; const cx = width / 2; const cy = height / 2; const radius = Math.min(width, height) * .28;
      context.clearRect(0, 0, width, height); context.strokeStyle = `${color}55`; context.lineWidth = 1;
      for (let ring = 0; ring < complexity + 1; ring++) { context.beginPath(); for (let i = 0; i <= settings.particles; i++) { const t = i / settings.particles * Math.PI * 2; const wobble = shape === "wave" ? Math.sin(t * 5 + angle * 2) * 10 : shape === "knot" ? Math.sin(t * 3 + angle) * 18 : 0; const x = cx + Math.cos(t + angle * (ring % 2 ? -.2 : .2)) * (radius + wobble + ring * 12); const y = cy + Math.sin(t * (shape === "knot" ? 2 : 1) + angle) * (radius * .5 + ring * 10); i ? context.lineTo(x, y) : context.moveTo(x, y); } context.stroke(); }
      context.fillStyle = color; context.shadowBlur = 18; context.shadowColor = color; context.beginPath(); context.arc(cx + Math.cos(angle) * radius * .55, cy + Math.sin(angle * 1.4) * radius * .45, 4, 0, Math.PI * 2); context.fill(); context.shadowBlur = 0;
      if (playing && visible) { angle += .006 * speed; frame = requestAnimationFrame(draw); }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible && playing) draw(); else cancelAnimationFrame(frame); });
    observer.observe(canvas); resize(); draw(); window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("resize", resize); };
  }, [shape, color, speed, complexity, quality, playing]);
  const reset = () => { setShape("orbital"); setColor(colors[0]); setSpeed(1); setComplexity(2); setPlaying(true); };
  return <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#09090b]"><div className="grid lg:grid-cols-[1.1fr_.9fr]"><div className="relative min-h-[20rem] border-b border-white/10 lg:border-b-0 lg:border-r"><canvas ref={canvasRef} className="h-full min-h-[20rem] w-full" aria-label="Interactive procedural graphics preview" /><span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[.18em] text-zinc-600">procedural study / {shape}</span></div><div className="space-y-6 p-6 sm:p-8"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-violet-300">Creative lab</p><h3 className="mt-3 text-2xl text-white">Shape, motion, material.</h3><p className="mt-2 text-sm leading-6 text-zinc-500">A small isolated canvas experiment. Adjust it without affecting the primary site rendering pipeline.</p></div><Control label="Geometry"><div className="flex flex-wrap gap-2">{shapes.map((item) => <button key={item} type="button" onClick={() => setShape(item)} className={`rounded-full border px-3 py-2 text-xs capitalize ${shape === item ? "border-violet-300 bg-violet-300/10 text-violet-200" : "border-zinc-800 text-zinc-500"}`} aria-pressed={shape === item}>{item}</button>)}</div></Control><Control label="Material"><div className="flex gap-2">{colors.map((item) => <button key={item} type="button" onClick={() => setColor(item)} className="h-7 w-7 rounded-full border-2 border-white/20" style={{ background: item }} aria-label={`Use ${item} material`} aria-pressed={color === item} />)}</div></Control><Control label={`Complexity ${complexity}`}><input type="range" min="1" max="4" value={complexity} onChange={(event) => setComplexity(Number(event.target.value))} className="w-full accent-violet-300" /></Control><Control label={`Speed ${speed.toFixed(1)}×`}><input type="range" min="0.2" max="2" step="0.1" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="w-full accent-violet-300" /></Control><div className="flex gap-3"><button type="button" onClick={() => setPlaying((value) => !value)} className="inline-flex items-center gap-2 rounded-full bg-violet-300 px-4 py-2 text-xs font-semibold text-zinc-950">{playing ? <Pause size={13} /> : <Play size={13} />}{playing ? "Pause" : "Play"}</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-xs text-zinc-300"><RotateCcw size={13} />Reset</button><span className="ml-auto self-center font-mono text-[10px] uppercase tracking-wider text-zinc-600">quality: {GRAPHICS_QUALITY[quality].label}</span></div></div></div></div>;
}

function Control({ label, children }) { return <div><p className="mb-2 font-mono text-[10px] uppercase tracking-[.16em] text-zinc-600">{label}</p>{children}</div>; }
