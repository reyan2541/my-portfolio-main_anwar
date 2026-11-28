import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { profile } from "@/lib/data";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="From shipping web apps to building ML systems">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-soft md:text-lg">
          {profile.about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-line rounded-3xl border border-line bg-panel">
            {[{ label: "Name", value: profile.fullName }, ...profile.facts].map((f) => (
              <div key={f.label} className="flex items-center justify-between gap-4 px-6 py-4">
                <dt className="text-sm text-mute">{f.label}</dt>
                <dd className="text-right text-sm font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
