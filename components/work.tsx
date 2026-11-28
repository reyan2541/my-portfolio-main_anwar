"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Lightbox } from "./ui/lightbox";
import { ArrowUpRight, Images, Brain, Code2 } from "lucide-react";
import { Section } from "./ui/section";
import { cn } from "@/lib/utils";
import { projects, type Project, type ProjectCategory } from "@/lib/data";

const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "web", label: "Web & mobile" },
  { id: "client", label: "Client work" },
];

const categoryLabel: Record<ProjectCategory, string> = {
  ai: "AI & ML",
  web: "Web",
  client: "Client project",
};

function Cover({ project }: { project: Project }) {
  if (project.cover) {
    return (
      <>
        <Image
          src={project.cover}
          alt={`${project.title} preview`}
          placeholder="blur"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        {project.metric && (
          <div className="absolute bottom-4 right-4 rounded-2xl border border-white/15 bg-black/55 px-4 py-2 text-right text-white backdrop-blur-md">
            <p className="text-2xl font-semibold leading-none tracking-tight">{project.metric.value}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-white/70">{project.metric.label}</p>
          </div>
        )}
      </>
    );
  }
  const Icon = project.category.includes("ai") ? Brain : Code2;
  return (
    <div className="bg-grid relative flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/15 via-panel-2 to-accent-2/10">
      <Icon className="absolute right-6 top-6 text-accent/30" size={56} strokeWidth={1} />
      {project.metric ? (
        <div className="text-center">
          <p className="text-gradient text-6xl font-semibold tracking-tight md:text-7xl">{project.metric.value}</p>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-mute">{project.metric.label}</p>
        </div>
      ) : (
        <p className="max-w-[16rem] text-center font-mono text-sm text-soft">
          {project.tech.slice(0, 3).join(" · ")}
        </p>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-panel transition-colors hover:border-accent/40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), color-mix(in oklab, var(--accent) 9%, transparent), transparent 60%)",
        }}
      />
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <Cover project={project} />
        {project.status && (
          <span className="absolute left-4 top-4 rounded-full border border-amber-500/30 bg-amber-100/90 px-3 py-1 font-mono text-[11px] text-amber-800 dark:bg-amber-300/10 dark:text-amber-200 backdrop-blur">
            {project.status}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          {project.category.map((c) => (
            <span key={c} className="font-mono text-[11px] uppercase tracking-wider text-accent">
              {categoryLabel[c]}
            </span>
          ))}
          {project.date && <span className="font-mono text-[11px] text-mute">{project.date}</span>}
        </div>
        <h3 className="text-xl font-semibold text-fg md:text-2xl">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mute md:text-base">{project.summary}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-soft">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-line bg-fg/[0.03] px-3 py-1 text-xs text-soft">
              {t}
            </li>
          ))}
        </ul>

        <div className="relative z-20 mt-auto flex flex-wrap gap-3 pt-6">
          {project.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              {l.label} <ArrowUpRight size={14} />
            </a>
          ))}
          {project.photos && (
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <Images size={14} /> View {project.photos.length} screens
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const shown = projects.filter((p) => filter === "all" || p.category.includes(filter));

  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Projects I've built"
      intro="Machine-learning systems, client platforms and full-stack products, from model training to deployed interfaces."
    >
      <div role="group" aria-label="Filter projects" className="mb-10 inline-flex rounded-full border border-line bg-panel p-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "relative rounded-full px-5 py-2 text-sm transition-colors",
              filter === f.id ? "text-accent-fg" : "text-mute hover:text-fg",
            )}
          >
            {filter === f.id && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 -z-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative">{f.label}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setOpen(p)} />
          ))}
        </AnimatePresence>
      </motion.div>

      {open?.photos && (
        <Lightbox
          title={open.title}
          items={open.photos.map((src, i) => ({ src, alt: `${open.title}, screenshot ${i + 1}` }))}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}
