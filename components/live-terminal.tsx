"use client";

import { useEffect, useState } from "react";

const LINE = "npm install ziad-ui-pro";

export function LiveTerminal() {
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<"type" | "done">("type");

  useEffect(() => {
    if (phase !== "type") return;
    if (shown >= LINE.length) {
      const t = setTimeout(() => setPhase("done"), 600);
      return () => clearTimeout(t);
    }
    const id = setTimeout(() => setShown((s) => s + 1), 42 + Math.random() * 40);
    return () => clearTimeout(id);
  }, [shown, phase]);

  useEffect(() => {
    if (phase !== "done") return;
    const id = setTimeout(() => {
      setShown(0);
      setPhase("type");
    }, 3800);
    return () => clearTimeout(id);
  }, [phase]);

  const text = LINE.slice(0, shown);

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#07090E] shadow-[0_0_0_1px_rgba(99,102,241,0.08),0_24px_80px_-24px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#FF5F56]" />
        <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
        <span className="size-2.5 rounded-full bg-[#27C93F]" />
        <span className="ml-2 font-mono text-[11px] text-white/35">ziad-ui — zsh</span>
      </div>
      <div className="p-5 font-mono text-sm leading-relaxed text-white/90 md:p-6 md:text-[15px]">
        <p className="text-white/40">
          <span className="text-indigo-400/90">➜</span> <span className="text-emerald-400/90">~</span>{" "}
          <span className="text-white/50">projects/acme-saas</span>
        </p>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-1">
          <span className="text-indigo-400/90">$</span>
          <span className="text-white/90">{text}</span>
          {phase === "type" && (
            <span className="inline-block h-[1.1em] w-2 translate-y-[2px] animate-pulse bg-indigo-400" />
          )}
        </p>
        {phase === "done" && (
          <p className="mt-4 space-y-1 text-white/55">
            <span className="block text-emerald-400/85">added 1 package in 812ms</span>
            <span className="block text-white/35">found 0 vulnerabilities</span>
          </p>
        )}
      </div>
    </div>
  );
}
