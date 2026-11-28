import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, intro, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl px-5 py-24 md:py-32", className)}>
      <Reveal className="mb-12 max-w-2xl md:mb-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-fg md:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base leading-relaxed text-mute md:text-lg">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
