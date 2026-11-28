import { existsSync } from "node:fs";
import path from "node:path";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Stats } from "@/components/stats";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Experience } from "@/components/experience";
import { Work } from "@/components/work";
import { Research } from "@/components/research";
import { Skills } from "@/components/skills";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Certificates } from "@/components/certificates";
import { profile } from "@/lib/data";
import { loadCertificates } from "@/lib/load-certificates";

export default function Home() {
  // The "Download CV" button only shows once the PDF is actually in public/.
  const hasCv = existsSync(path.join(process.cwd(), "public", profile.cvPath));

  return (
    <>
      <Nav />
      <main>
        <Hero hasCv={hasCv} />
        <Stats />
        <About />
        <Services />
        <Experience />
        <Certificates items={loadCertificates()} />
        <Work />
        <Research />
        <Skills />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
