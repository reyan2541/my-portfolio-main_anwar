import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiHuggingface } from "react-icons/si";
import { Mail } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  const links = [
    { href: profile.socials.github, label: "GitHub", Icon: FaGithub },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: FaLinkedin },
    { href: profile.socials.huggingface, label: "Hugging Face", Icon: SiHuggingface },
    { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
  ];
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <p className="text-sm text-mute">
          © {new Date().getFullYear()} {profile.fullName}. Built with Next.js.
        </p>
        <ul className="flex items-center gap-5">
          {links.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-mute transition-colors hover:text-accent"
              >
                <Icon size={20} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
