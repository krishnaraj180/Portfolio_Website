"use client";

import { useMemo, useState } from "react";
import { Copy, Terminal } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import InteractiveGraphicsLab from "@/components/interactive/InteractiveGraphicsLab";
import IdentityExplorer from "@/components/interactive/IdentityExplorer";
import ProfessionalFAQ from "@/components/interactive/ProfessionalFAQ";

const commands = ["help", "about", "skills", "projects", "experience", "contact", "github", "resume", "theme", "clear"];
const outputFor = (command) => ({ help: `Available commands: ${commands.join("  ")}`, about: `${portfolio.name} — ${portfolio.role}. ${portfolio.summary}`, skills: skills.map(([group, list]) => `${group}: ${list.join(", ")}`).join("\n"), projects: projects.slice(0, 4).map((project) => `• ${project.title} — ${project.status}`).join("\n"), experience: "Software Developer Intern · Codework.ai · Chennai", contact: `Email ${portfolio.email}\nLocation ${portfolio.location}\nAvailable for selected freelance projects.`, github: "github.com/krishnaraj180", resume: "Resume: /images/Resume.pdf", theme: "Obsidian / ivory / electric lavender", clear: "" });

export default function DeveloperPlayground() {
  const [history, setHistory] = useState(["Type help to explore this portfolio."]);
  const [command, setCommand] = useState("");
  const prompt = useMemo(() => `krishna@portfolio:~$ ${command}`, [command]);
  const run = (event) => { event.preventDefault(); const normalized = command.trim().toLowerCase(); if (!normalized) return; setHistory((current) => normalized === "clear" ? [] : [...current, prompt, outputFor(normalized) || `Unknown command. Try: ${commands.join(", ")}`]); setCommand(""); };
  return <div className="space-y-12"><div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090b] shadow-2xl"><div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex items-center gap-2 text-[10px] uppercase tracking-[.18em] text-zinc-500"><Terminal size={14} className="text-violet-300" /> developer playground</div><button type="button" onClick={() => navigator.clipboard?.writeText(commands.join("\n"))} className="text-zinc-600 transition hover:text-white" aria-label="Copy supported commands"><Copy size={14} /></button></div><div className="min-h-64 space-y-2 overflow-auto p-5 font-mono text-xs leading-6 text-zinc-400" role="log" aria-live="polite">{history.map((line, index) => <p key={`${line}-${index}`} className={line.startsWith("krishna@") ? "text-violet-200" : "whitespace-pre-wrap"}>{line}</p>)}<form onSubmit={run} className="flex gap-2"><span className="text-emerald-300">$</span><input value={command} onChange={(event) => setCommand(event.target.value)} aria-label="Terminal command" className="min-w-0 flex-1 bg-transparent text-white outline-none" placeholder="help" autoComplete="off" /></form></div></div><InteractiveGraphicsLab /><section><p className="font-mono text-[10px] uppercase tracking-[.18em] text-violet-300">Identity explorer</p><h3 className="mt-3 text-3xl text-white">Engineering, creativity, problem-solving and product thinking.</h3><div className="mt-6"><IdentityExplorer /></div></section><section><p className="font-mono text-[10px] uppercase tracking-[.18em] text-violet-300">Practical questions</p><h3 className="mt-3 text-3xl text-white">A clear way to start.</h3><div className="mt-6"><ProfessionalFAQ /></div></section></div>;
}
