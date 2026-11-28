"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { ButtonLink } from "./ui/button";
import { NeuralField } from "./neural-field";
import { profile } from "@/lib/data";
import photo from "../public/anwar-profile.jpg";

const ease = [0.16, 1, 0.3, 1] as const;
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export function Hero({ hasCv }: { hasCv: boolean }) {
  const words = profile.headline.split(" ");

  return (
    <section id="top" className="relative isolate overflow-hidden pt-16">
      {/* Backdrop: grid, glow, network */}
      <div className="bg-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute left-1/2 top-[-10%] -z-20 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-glow blur-[120px]" />
      <NeuralField className="absolute inset-0 -z-10 h-full w-full" />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for freelance & research roles
          </motion.p>

          <motion.p variants={item} className="mt-6 text-lg text-soft">
            Hi, I&apos;m <span className="font-semibold text-fg">{profile.name}</span>, an {profile.role.replace("&", "and")}.
          </motion.p>

          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className={`inline-block ${w.startsWith("machine") || w.startsWith("learning") ? "text-gradient" : ""}`}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.25 + i * 0.05, ease }}
              >
                {w}&nbsp;
              </motion.span>
            ))}
          </h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-mute md:text-lg">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#work">
              See my work <ArrowRight size={16} />
            </ButtonLink>
            {hasCv ? (
              <ButtonLink variant="ghost" href={profile.cvPath} download>
                Download CV <Download size={16} />
              </ButtonLink>
            ) : (
              <ButtonLink variant="ghost" href="#contact">
                Get in touch
              </ButtonLink>
            )}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-5 text-mute">
            <span className="flex items-center gap-1.5 text-sm">
              <MapPin size={14} /> {profile.location}
            </span>
            <span className="h-4 w-px bg-line" />
            {[
              { href: profile.socials.github, label: "GitHub", Icon: FaGithub },
              { href: profile.socials.linkedin, label: "LinkedIn", Icon: FaLinkedin },
              { href: profile.socials.huggingface, label: "Hugging Face", Icon: SiHuggingface },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="transition-colors hover:text-accent"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease }}
          className="relative mx-auto w-60 sm:w-72 lg:w-full lg:max-w-sm"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-accent/40 via-transparent to-accent-2/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-fg/10 bg-panel p-2">
            <Image
              src={photo}
              alt={`Portrait of ${profile.name}`}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 384px, 288px"
              className="aspect-[4/5] w-full rounded-[1.6rem] object-cover object-[50%_25%]"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-line bg-panel/90 px-4 py-3 backdrop-blur">
            <p className="font-mono text-[10px] uppercase tracking-wider text-mute">Now</p>
            <p className="text-sm font-medium text-fg">MSc in AI · AAU</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
