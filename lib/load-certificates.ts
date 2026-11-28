import { readdirSync } from "node:fs";
import path from "node:path";
import { certificateMeta } from "./certificates";
import type { CertificateItem } from "@/components/certificates";

/** Every image in public/certificates/, captioned from lib/certificates.ts, at build time. */
export function loadCertificates(): CertificateItem[] {
  let files: string[] = [];
  try {
    files = readdirSync(path.join(process.cwd(), "public", "certificates")).filter((f) =>
      /\.(jpe?g|png|webp)$/i.test(f),
    );
  } catch {
    return [];
  }
  const known = certificateMeta.filter((m) => files.includes(m.file));
  const unknown = files
    .filter((f) => !certificateMeta.some((m) => m.file === f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => {
      const num = file.match(/(\d+)\.\w+$/)?.[1];
      return { file, title: `Document ${num ?? file}`, issuer: "" };
    });
  return [...known, ...unknown].map((m) => ({ ...m, src: `/certificates/${m.file}` }));
}
