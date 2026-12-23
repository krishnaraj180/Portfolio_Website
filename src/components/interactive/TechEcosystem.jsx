"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const groups = {
  Frontend: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  Product: ["Redux Toolkit", "Socket.IO", "Jest", "Git"],
};
const relationships = [["React.js", "Next.js"], ["Next.js", "Tailwind CSS"], ["Next.js", "Node.js"], ["Node.js", "Express.js"], ["Express.js", "MongoDB"], ["React.js", "Redux Toolkit"], ["Node.js", "Socket.IO"], ["React.js", "Jest"]];

export default function TechEcosystem() {
  const [active, setActive] = useState("All");
  const visible = useMemo(() => active === "All" ? Object.values(groups).flat() : groups[active], [active]);
  const positions = { "React.js": [16, 35], "Next.js": [38, 18], "TypeScript": [66, 16], JavaScript: [80, 40], "Tailwind CSS": [56, 57], "Node.js": [28, 68], "Express.js": [52, 80], MongoDB: [80, 72], "REST APIs": [10, 82], "Redux Toolkit": [10, 12], "Socket.IO": [68, 88], Jest: [86, 17], Git: [3, 54] };
  return <div className="grid gap-6 lg:grid-cols-[.65fr_1.35fr]"><div className="flex flex-wrap gap-2 lg:flex-col lg:items-start">{["All", ...Object.keys(groups)].map((group) => <button key={group} type="button" onClick={() => setActive(group)} className={`rounded-full border px-4 py-2 text-left text-sm transition ${active === group ? "border-violet-300/60 bg-violet-300/10 text-violet-200" : "border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-white"}`} aria-pressed={active === group}>{group}</button>)}</div><div className="relative min-h-[25rem] overflow-hidden rounded-3xl border border-white/10 bg-[#09090b]" aria-label="Interactive technology constellation"><svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true"><defs><linearGradient id="tech-line" x1="0" x2="1"><stop stopColor="#a78bfa" stopOpacity=".05" /><stop offset=".5" stopColor="#c4b5fd" stopOpacity=".5" /><stop offset="1" stopColor="#a78bfa" stopOpacity=".05" /></linearGradient></defs>{relationships.map(([from, to]) => <line key={`${from}-${to}`} x1={positions[from][0]} y1={positions[from][1]} x2={positions[to][0]} y2={positions[to][1]} stroke="url(#tech-line)" strokeWidth=".22" />)}</svg>{Object.entries(positions).map(([name, [left, top]]) => { const isVisible = visible.includes(name); return <motion.button key={name} type="button" onClick={() => setActive(Object.keys(groups).find((group) => groups[group].includes(name)) || "All")} animate={{ opacity: isVisible ? 1 : .2, scale: isVisible ? 1 : .82 }} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${left}%`, top: `${top}%` }} aria-label={`Explore ${name}`}><span className="mx-auto block h-3 w-3 rounded-full border border-violet-100 bg-violet-300 shadow-[0_0_20px_rgba(196,181,253,.9)]" /><span className="mt-2 block whitespace-nowrap font-mono text-[9px] uppercase tracking-wider text-zinc-400">{name}</span></motion.button>; })}<p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[.18em] text-zinc-600">selected: {active} · connections show practical relationships</p></div></div>;
}
