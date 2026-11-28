"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Expand, ChevronDown } from "lucide-react";
import { Section } from "./ui/section";
import { Lightbox } from "./ui/lightbox";
import { certificateGroups, type CertificateGroup, type CertificateMeta } from "@/lib/certificates";
import { cn } from "@/lib/utils";

export type CertificateItem = CertificateMeta & { src: string };

const INITIAL = 8;

export function Certificates({ items }: { items: CertificateItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [group, setGroup] = useState<"all" | CertificateGroup>("all");
  if (items.length === 0) return null;

  const filtered = group === "all" ? items : items.filter((c) => c.group === group);
  const shown = showAll ? filtered : filtered.slice(0, INITIAL);
  const tabs = [
    { id: "all" as const, label: "All", count: items.length },
    ...certificateGroups
      .map((g) => ({ ...g, count: items.filter((c) => c.group === g.id).length }))
      .filter((g) => g.count > 0),
  ];

  return (
    <Section
      id="certificates"
      eyebrow="Credentials"
      title="Certificates & documents"
      intro={`Scans of my degree, admissions, training certificates, awards and school records: ${items.length} documents. Click any one to view it full size.`}
    >
      <div role="group" aria-label="Filter documents" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={group === t.id}
            onClick={() => {
              setGroup(t.id);
              setShowAll(false);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              group === t.id
                ? "border-accent bg-accent text-accent-fg"
                : "border-line text-mute hover:border-accent/50 hover:text-fg",
            )}
          >
            {t.label} <span className="opacity-60">{t.count}</span>
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((c, i) => (
          <motion.li
            key={c.file}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-panel text-left transition-colors hover:border-accent/50"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-fg/[0.04]">
                <Image
                  src={c.src}
                  alt={c.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-ink/80 text-fg opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand size={14} />
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1 p-4">
                {(c.kind || c.year) && (
                  <p className="font-mono text-[11px] text-accent">
                    {[c.kind, c.year].filter(Boolean).join(" · ")}
                  </p>
                )}
                <p className="line-clamp-2 text-sm font-medium text-fg">{c.title}</p>
                {c.issuer && <p className="line-clamp-1 text-xs text-mute">{c.issuer}</p>}
              </div>
            </button>
          </motion.li>
        ))}
      </ul>

      {filtered.length > INITIAL && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {showAll ? "Show fewer" : `Show all ${filtered.length}`}
            <ChevronDown size={15} className={showAll ? "rotate-180 transition-transform" : "transition-transform"} />
          </button>
        </div>
      )}

      {open !== null && (
        <Lightbox
          title="Certificates & documents"
          startIndex={open}
          items={filtered.map((c) => ({
            src: c.src,
            alt: c.title,
            caption: [c.title, c.issuer].filter(Boolean).join(", "),
          }))}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}
