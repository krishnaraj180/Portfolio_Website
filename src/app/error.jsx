"use client";

export default function GlobalError({ reset }) {
  return <main className="flex min-h-screen items-center justify-center px-5 text-center"><div><p className="font-mono text-xs uppercase tracking-[.2em] text-violet-300">Something went wrong</p><h1 className="mt-4 text-4xl text-white">This page could not load.</h1><p className="mt-4 text-zinc-400">Please try again, or return to the homepage.</p><div className="mt-8 flex justify-center gap-3"><button type="button" onClick={() => reset()} className="rounded-full bg-violet-300 px-5 py-3 text-sm font-semibold text-zinc-950">Try again</button><a href="/" className="rounded-full border border-zinc-700 px-5 py-3 text-sm text-white">Home</a></div></div></main>;
}
