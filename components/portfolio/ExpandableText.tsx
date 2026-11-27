"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function ExpandableText({ text, collapseAfter = 600 }: { text: string; collapseAfter?: number }) {
  const [open, setOpen] = useState(false);
  const paragraphs = text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const long = text.length > collapseAfter;

  return (
    <div>
      <div className={cn("relative space-y-4", long && !open && "max-h-60 overflow-hidden")}>
        {paragraphs.map((p, i) => (
          <p key={i} className="font-body text-base leading-[1.8] text-brand-slate sm:text-lg">
            {p}
          </p>
        ))}
        {long && !open && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-paper to-transparent"
          />
        )}
      </div>
      {long && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-4 inline-flex items-center gap-1.5 font-body text-sm font-bold text-brand-navy hover:text-brand-dark"
        >
          {open ? "Show less" : "Read the full story"}
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
        </button>
      )}
    </div>
  );
}
