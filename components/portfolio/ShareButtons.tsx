"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa6";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => (typeof window !== "undefined" ? window.location.href : "");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  }

  const btn =
    "inline-flex h-10 items-center justify-center gap-2 rounded-full border-2 border-brand-dark/10 bg-white px-4 font-body text-sm font-bold text-brand-dark transition hover:border-brand-dark";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 font-body text-sm font-semibold text-brand-slate">Share</span>
      <button type="button" onClick={copy} className={btn}>
        {copied ? <Check className="h-4 w-4 text-brand-navy" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <a
        className={btn}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on WhatsApp"
        onClick={(e) => {
          e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`;
        }}
        href="https://wa.me/"
      >
        <FaWhatsapp className="h-4 w-4" />
      </a>
      <a
        className={btn}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on Facebook"
        onClick={(e) => {
          e.currentTarget.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`;
        }}
        href="https://www.facebook.com/sharer/sharer.php"
      >
        <FaFacebookF className="h-4 w-4" />
      </a>
    </div>
  );
}
