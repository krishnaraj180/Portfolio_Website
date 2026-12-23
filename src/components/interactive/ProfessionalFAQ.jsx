"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faq } from "@/content/brand";

export default function ProfessionalFAQ() {
  const [open, setOpen] = useState(null);
  return <div className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800">{faq.map(([question, answer], index) => <div key={question}><button type="button" onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-sm text-zinc-200" aria-expanded={open === index} aria-controls={`faq-${index}`}><span>{question}</span><Plus size={16} className={`shrink-0 text-violet-300 transition ${open === index ? "rotate-45" : ""}`} /></button>{open === index && <p id={`faq-${index}`} className="max-w-3xl px-5 pb-5 text-sm leading-7 text-zinc-400">{answer}</p>}</div>)}</div>;
}
