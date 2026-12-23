"use client";

import { motion } from "framer-motion";
import CinematicProjectCover from "@/components/projects/CinematicProjectCover";

export default function ProjectExhibition({ projects }) {
  return <section className="mb-16" aria-labelledby="flagship-projects"><div className="mb-7 flex items-end justify-between gap-5"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-violet-300">Flagship exhibition</p><h2 id="flagship-projects" className="mt-3 text-3xl tracking-[-.04em] text-white sm:text-5xl">Products with a point of view<span className="text-violet-300">.</span></h2></div><motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="hidden font-mono text-[10px] uppercase tracking-[.18em] text-zinc-600 sm:block">Actual screenshots / verified records</motion.span></div><div className="space-y-7">{projects.map((project, index) => <CinematicProjectCover key={project.slug} project={project} index={index} />)}</div></section>;
}
