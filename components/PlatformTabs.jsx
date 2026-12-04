"use client";
import { motion } from "framer-motion";
import { PLATFORMS } from "@/lib/platforms";

export default function PlatformTabs({ value, onChange }) {
  const items = [{ slug: "all", name: "All sites" }, ...PLATFORMS];
  return (
    <div role="tablist" aria-label="Platform" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {items.map((p) => (
        <button key={p.slug} role="tab" aria-selected={value === p.slug} onClick={() => onChange(p.slug)}
          className="relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold">
          {value === p.slug && (
            <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
          )}
          <span className={`relative ${value === p.slug ? "text-paper" : "text-mute hover:text-ink"}`}>{p.name}</span>
        </button>
      ))}
    </div>
  );
}
