"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { calculateEstimate, PROJECT_TYPES } from "@/config/pricing";

const initialClient = { name: "", email: "", phone: "", company: "", contactPreference: "Email" };

export default function InquiryWizard({ initialEstimate = {} }) {
  const [step, setStep] = useState(0);
  const [client, setClient] = useState(initialClient);
  const [details, setDetails] = useState({ projectName: "", businessCategory: "", objective: "", audience: "", website: "", budget: "", timeline: "" });
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState("");
  const estimate = useMemo(() => calculateEstimate(initialEstimate), [initialEstimate]);
  const update = (setter, key) => (event) => setter((current) => ({ ...current, [key]: event.target.value }));
  const valid = step === 0 ? details.projectName && details.businessCategory : step === 1 ? details.objective : step === 2 ? true : client.name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client.email);

  const submit = async () => {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ client, ...details, estimate: initialEstimate }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      setReference(result.reference || "received");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") return <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/10 p-8 text-center"><CheckCircle2 className="mx-auto text-emerald-300" size={36} /><h2 className="mt-5 text-3xl text-white">Inquiry received.</h2><p className="mx-auto mt-3 max-w-md text-sm leading-7 text-zinc-300">Your reference is <span className="font-mono text-emerald-200">{reference}</span>. The estimate is approximate and will be refined after we understand the scope together.</p><a href="/" className="mt-7 inline-flex rounded-full border border-emerald-300/30 px-5 py-3 text-sm text-white">Back to portfolio</a></div>;

  return <div className="rounded-3xl border border-zinc-800 bg-[#111114] p-5 sm:p-8"><div className="mb-8 flex items-center justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-violet-300">Inquiry / Step {step + 1} of 4</p><h2 className="mt-2 text-2xl text-white">{["Project overview", "Requirements", "Budget & timeline", "Your details"][step]}</h2></div><span className="text-sm text-zinc-500">{step + 1}/4</span></div>{step === 0 && <div className="grid gap-5 sm:grid-cols-2"><Field label="Project name" value={details.projectName} onChange={update(setDetails, "projectName")} placeholder="e.g. Operations dashboard" /><Field label="Business category" value={details.businessCategory} onChange={update(setDetails, "businessCategory")} placeholder="e.g. Education, retail, SaaS" /><Field label="New or existing project?" value={details.website} onChange={update(setDetails, "website")} placeholder="New project / Existing website URL" /><Field label="Target audience" value={details.audience} onChange={update(setDetails, "audience")} placeholder="Who will use it?" /></div>}{step === 1 && <div className="space-y-5"><label className="block text-sm text-zinc-300">What should this project achieve?<textarea rows={6} value={details.objective} onChange={update(setDetails, "objective")} placeholder="Describe the problem or opportunity..." className="form-control mt-2 w-full rounded-xl border border-zinc-800 px-4 py-3 outline-none focus:border-violet-300" /></label><p className="text-xs text-zinc-500">Selected project type: {PROJECT_TYPES.find((item) => item.id === initialEstimate.projectType)?.label || "Not specified"}</p></div>}{step === 2 && <div className="grid gap-5 sm:grid-cols-2"><Field label="Budget range" value={details.budget} onChange={update(setDetails, "budget")} placeholder="Optional" /><Field label="Preferred timeline" value={details.timeline} onChange={update(setDetails, "timeline")} placeholder="Flexible, 1–3 months..." /><div className="rounded-2xl border border-violet-300/20 bg-violet-300/10 p-5 sm:col-span-2"><p className="text-xs uppercase tracking-wider text-violet-200">Planning estimate</p><p className="mt-2 text-2xl text-white">₹{estimate.min.toLocaleString("en-IN")} – ₹{estimate.max.toLocaleString("en-IN")}</p><p className="mt-2 text-xs text-zinc-400">This range is informational and will be validated on submission.</p></div></div>}{step === 3 && <div className="grid gap-5 sm:grid-cols-2"><Field label="Full name" value={client.name} onChange={update(setClient, "name")} placeholder="Your name" /><Field label="Email address" value={client.email} onChange={update(setClient, "email")} placeholder="you@example.com" type="email" /><Field label="Phone (optional)" value={client.phone} onChange={update(setClient, "phone")} placeholder="+91..." /><Field label="Company (optional)" value={client.company} onChange={update(setClient, "company")} placeholder="Company name" /></div>}{status === "error" && <p role="alert" className="mt-5 text-sm text-red-300">We could not submit this inquiry. Please try again or email directly.</p>}<div className="mt-8 flex justify-between border-t border-zinc-800 pt-5"><button type="button" disabled={step === 0 || status === "sending"} onClick={() => setStep(step - 1)} className="inline-flex items-center gap-2 text-sm text-zinc-400 disabled:opacity-30"><ArrowLeft size={15} />Back</button>{step < 3 ? <button type="button" disabled={!valid} onClick={() => setStep(step + 1)} className="inline-flex items-center gap-2 rounded-full bg-violet-300 px-5 py-3 text-sm font-semibold text-zinc-950 disabled:opacity-40">Next <ArrowRight size={15} /></button> : <button type="button" disabled={!valid || status === "sending"} onClick={submit} className="rounded-full bg-violet-300 px-5 py-3 text-sm font-semibold text-zinc-950 disabled:opacity-40">{status === "sending" ? "Submitting..." : "Submit inquiry"}</button>}</div><p className="mt-4 text-xs text-zinc-600">Your details are used only to respond to this project inquiry.</p></div>;
}

function Field({ label, value, onChange, placeholder, type = "text" }) { return <label className="block text-sm text-zinc-300">{label}<input type={type} value={value} onChange={onChange} placeholder={placeholder} className="form-control mt-2 w-full rounded-xl border border-zinc-800 px-4 py-3 outline-none focus:border-violet-300" /></label>; }
