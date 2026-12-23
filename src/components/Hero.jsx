"use client";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import dynamic from "next/dynamic";
import ParticleBackground from "@/components/interactive/ParticleBackground";
import MagneticButton from "@/components/motion/MagneticButton";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false, loading: () => <div className="h-full w-full rounded-full bg-violet-300/10" /> });

const ease = [0.16, 1, 0.3, 1];
export default function Hero() {
  return <section id="home" className="relative flex min-h-[92vh] items-end overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:min-h-screen"><ParticleBackground /><div className="grid-bg pointer-events-none absolute inset-0 opacity-70" /><div className="ambient-orb pointer-events-none absolute -right-40 top-24 h-[34rem] w-[34rem] rounded-full bg-violet-400/10 blur-[120px]" /><div className="pointer-events-none absolute left-1/3 top-1/4 h-px w-1/3 bg-gradient-to-r from-transparent via-violet-300/30 to-transparent" />
    <div className="relative mx-auto w-full max-w-6xl"><motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .1, ease }} className="mb-7 font-mono text-[11px] uppercase tracking-[.28em] text-zinc-500">Software developer · digital creator</motion.p>
<motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .18, ease }} className="max-w-5xl text-[clamp(3.6rem,10vw,9rem)] font-medium leading-[.86] tracking-[-.075em] text-white">I don&apos;t just write code<span className="accent-text">.</span><br /><span className="text-zinc-500">I build experiences.</span></motion.h1>
      <div className="mt-10 grid items-end gap-8 lg:grid-cols-[1fr_.72fr_auto]"><motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .35, ease }} className="max-w-md text-base leading-7 text-zinc-400">Building meaningful digital experiences through design, technology and innovation. Full stack development with a product-minded eye for detail.</motion.p><div className="hidden h-56 lg:block" aria-hidden="true"><HeroScene /></div><motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .45, ease }} className="flex flex-wrap gap-3"><MagneticButton href="#work" data-cursor="Explore" className="accent-bg inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold">Explore my work <ArrowUpRight size={16} /></MagneticButton><MagneticButton href="/start-project" data-cursor="Start" className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 text-sm font-semibold text-zinc-200 transition hover:border-zinc-400">Start a project <ArrowUpRight size={16} /></MagneticButton></motion.div></div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-14 flex items-center justify-between border-t border-zinc-800 pt-5"><div className="flex items-center gap-5 text-zinc-500"><a href="https://github.com/krishnaraj180" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-white"><Github size={17} /></a><a href="https://linkedin.com/in/krishnaraj180" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-white"><Linkedin size={17} /></a><span className="font-mono text-[10px] uppercase tracking-[.2em]">{portfolio.location}</span></div><a href="#work" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-zinc-500">Scroll to explore <ArrowDown size={14} /></a></motion.div>
    </div></section>;
}
