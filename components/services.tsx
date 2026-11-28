import { Code2, ServerCog, BrainCircuit, Check } from "lucide-react";
import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { services } from "@/lib/data";

const icons = { software: Code2, support: ServerCog, ai: BrainCircuit } as const;

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="What I do"
      title="Build it, run it, make it smarter"
      intro="I design and build software, keep it running reliably in production, and add machine learning where it earns its place."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[s.id as keyof typeof icons];
          return (
            <Reveal
              key={s.id}
              delay={i * 0.08}
              className="group flex flex-col rounded-3xl border border-line bg-panel p-7 transition-colors hover:border-accent/50"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.summary}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-soft">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
