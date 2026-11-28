import { Quote } from "lucide-react";
import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Kind words" title="What clients say">
      <div className="columns-1 gap-6 md:columns-2 [&>*]:mb-6">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.06} className="break-inside-avoid">
            <figure className="rounded-3xl border border-line bg-panel p-7">
              <Quote className="text-accent" size={22} />
              <blockquote className="mt-4 text-base leading-relaxed text-soft md:text-lg">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 text-sm font-semibold text-accent">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span>
                  <span className="block text-sm font-medium text-fg">{t.name}</span>
                  {t.role && <span className="block text-xs text-mute">{t.role}</span>}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
