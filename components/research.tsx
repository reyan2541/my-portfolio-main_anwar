import { FileText } from "lucide-react";
import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { research } from "@/lib/data";

export function Research() {
  return (
    <Section
      id="research"
      eyebrow="Research"
      title="Papers and ongoing work"
      intro="I'm interested in how models behave once they leave the lab: under distribution shift, and fairly across the people they affect."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {research.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.08} as="article" className="relative flex flex-col rounded-3xl border border-line bg-panel p-7 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                <FileText size={18} />
              </span>
              <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-soft">{r.status}</span>
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-wider text-accent">{r.venue}</p>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-fg">{r.title}</h3>
            <p className="mt-2 text-sm text-mute">{r.authors}</p>
            <p className="mt-4 text-sm leading-relaxed text-soft md:text-base">{r.summary}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
