"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { identityPerspectives } from "@/content/brand";

export default function IdentityExplorer() {
  const [active, setActive] = useState(identityPerspectives[0].id);
  const current = identityPerspectives.find((item) => item.id === active) || identityPerspectives[0];
  return <div className="grid gap-4 lg:grid-cols-[.7fr_1.3fr]"><div className="grid grid-cols-2 gap-3">{identityPerspectives.map((item, index) => <button key={item.id} type="button" onClick={() => setActive(item.id)} className={`min-h-28 rounded-2xl border p-4 text-left transition ${active === item.id ? "border-violet-300/60 bg-violet-300/10" : "border-zinc-800 bg-[#111114] hover:border-zinc-600"}`} aria-pressed={active === item.id}><span className="font-mono text-[10px] text-zinc-600">0{index + 1}</span><span className={`mt-5 block text-sm ${active === item.id ? "text-violet-200" : "text-zinc-300"}`}>{item.label}</span></button>)}</div><motion.article key={current.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-violet-300/20 bg-violet-300/5 p-6 sm:p-8"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-violet-300">Perspective / {current.label}</p><p className="mt-6 max-w-xl text-2xl leading-snug text-white">{current.description}</p><div className="mt-8 flex flex-wrap gap-2">{current.tags.map((tag) => <span key={tag} className="rounded-full border border-violet-300/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-violet-200">{tag}</span>)}</div></motion.article></div>;
}
