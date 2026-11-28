"use client";

import { useState } from "react";
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { Section } from "./ui/section";
import { Reveal } from "./ui/reveal";
import { availability, profile } from "@/lib/data";

const field =
  "w-full rounded-2xl border border-line bg-ink px-4 py-3 text-sm text-fg placeholder:text-mute/70 transition-colors focus:border-accent focus:outline-none";

export function Contact() {
  const [copied, setCopied] = useState(false);

  // No backend: the form opens the visitor's mail app with the message filled in.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") || `Hello from ${name}`);
    const body = `${data.get("message")}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const info = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Clock, label: "Hours", value: availability },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      intro="Have an ML problem, a product to ship, or a research collaboration in mind? Send me a message and I'll get back to you within a day or two."
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-panel p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-xs text-mute">Name</span>
                <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
              </label>
              <label className="space-y-2">
                <span className="text-xs text-mute">Email</span>
                <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
              </label>
            </div>
            <label className="block space-y-2">
              <span className="text-xs text-mute">Subject</span>
              <input name="subject" placeholder="Project, role or collaboration" className={field} />
            </label>
            <label className="block space-y-2">
              <span className="text-xs text-mute">Message</span>
              <textarea name="message" required rows={6} placeholder="Tell me a bit about it…" className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-accent-fg transition-all hover:bg-fg active:scale-[0.97]"
              >
                Send message <Send size={15} />
              </button>
              <p className="text-xs text-mute">Opens your email app with the message ready to send.</p>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-4">
          <ul className="divide-y divide-line rounded-3xl border border-line bg-panel">
            {info.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4 px-6 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-accent">
                  <Icon size={16} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-mute">{label}</p>
                  {href ? (
                    <a href={href} className="block truncate text-sm text-fg hover:text-accent">{value}</a>
                  ) : (
                    <p className="text-sm text-fg">{value}</p>
                  )}
                </div>
                {label === "Email" && (
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-mute hover:border-accent hover:text-accent"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={profile.socials.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-panel px-4 py-4 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <SiUpwork size={18} /> Hire me on Upwork
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-panel px-4 py-4 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              <FaLinkedin size={18} /> Connect on LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
