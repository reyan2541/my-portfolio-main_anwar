import { Briefcase, GraduationCap, Award } from "lucide-react";
import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { certifications, education, experiences, type TimelineItem } from "@/lib/data";

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative space-y-8 border-l border-line pl-8">
      {items.map((it, i) => (
        <Reveal as="li" key={it.id} delay={i * 0.05} className="relative">
          <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-ink" />
          <p className="font-mono text-xs text-accent">{it.date}</p>
          <h3 className="mt-1 text-lg font-medium text-fg">{it.title}</h3>
          <p className="text-sm text-mute">
            {it.org}
            {it.place && <span className="text-mute/70"> · {it.place}</span>}
          </p>
          {it.detail && <p className="mt-2 text-sm leading-relaxed text-soft">{it.detail}</p>}
        </Reveal>
      ))}
    </ol>
  );
}

function ColumnTitle({ icon: Icon, children }: { icon: typeof Briefcase; children: React.ReactNode }) {
  return (
    <h3 className="mb-8 flex items-center gap-3 text-sm font-medium uppercase tracking-wider text-fg">
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-panel text-accent">
        <Icon size={16} />
      </span>
      {children}
    </h3>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked and studied"
      intro="Remote roles for teams in Norway and the US, government and startup work in Addis Ababa, a BSc in Computer Engineering (CGPA 3.74), and now an MSc in AI."
    >
      <div className="grid gap-16 md:grid-cols-2">
        <div>
          <ColumnTitle icon={Briefcase}>Work</ColumnTitle>
          <Timeline items={experiences} />
        </div>
        <div className="space-y-16">
          <div>
            <ColumnTitle icon={GraduationCap}>Education</ColumnTitle>
            <Timeline items={education} />
          </div>
          <div>
            <ColumnTitle icon={Award}>Training & awards</ColumnTitle>
            <Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {certifications.map((c) => (
                  <li key={c.id} className="rounded-2xl border border-line bg-panel p-4 transition-colors hover:border-accent/40">
                    <p className="font-mono text-[11px] text-accent">{c.date}</p>
                    <p className="mt-1 text-sm font-medium text-fg">{c.title}</p>
                    <p className="text-xs text-mute">{c.org}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
