import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { skillGroups } from "@/lib/data";

const all = skillGroups.flatMap((g) => g.skills);

function Marquee() {
  return (
    <div
      aria-hidden
      className="relative mb-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...all, ...all].map((s, i) => (
          <div key={i} className="flex items-center gap-3 text-mute">
            <s.icon size={28} />
            <span className="whitespace-nowrap text-sm">{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Technologies I work with">
      <Marquee />
      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.06} className="rounded-3xl border border-line bg-panel p-6 md:p-7">
            <h3 className="mb-5 text-sm font-medium uppercase tracking-wider text-fg">{g.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center gap-2 rounded-full border border-line bg-fg/[0.03] px-3 py-1.5 text-sm text-soft transition-colors hover:border-accent/50 hover:text-fg"
                >
                  <s.icon size={15} className="text-accent" />
                  {s.name}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
