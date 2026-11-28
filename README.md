<p align="center">
  <img src=".github/assets/banner.png" alt="Anwar Gashaw · Portfolio" width="100%"/>
</p>

<h1 align="center">Anwar Gashaw · Portfolio</h1>

<p align="center"><i>AI engineer & full-stack developer: projects, research, credentials and contact in one fast, animated site</i></p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Vercel-live-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel"/>
  <img src="https://img.shields.io/badge/License-MIT-16a34a?style=for-the-badge" alt="License"/>
</p>

<p align="center">
  <a href="https://my-portfolio-main-anwar.vercel.app"><b>🚀 Live site</b></a> · <a href="#-features"><b>Features</b></a> · <a href="#develop"><b>Develop</b></a> · <a href="#editing-content"><b>Editing content</b></a>
</p>

---

## ✨ Features

- **Light & dark themes:** light by default, with a remembered toggle
- **Interactive hero:** a canvas neural-network that reacts to the pointer and respects reduced motion
- **What I do:** software development, application support & administration, and AI & data
- **Experience & education timeline**, plus training and awards
- **Credentials gallery:** 19 degree, transcript and certificate scans, filterable, with a full-screen viewer
- **Project case studies:** 10 projects with covers, live links and screenshot galleries
- **Research:** PanAfriCon AI 2026 paper and MSc thesis
- **Contact:** a form that opens the visitor's mail app, plus copy-to-clipboard email
- **Fast & accessible:** static pre-rendering, optimised images, keyboard-friendly dialogs

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Motion · Radix UI · TypeScript

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint       # ESLint (flat config)
npm run typecheck
```

Requires Node.js 20.9 or newer. The repo's `.npmrc` pins the official npm registry.

## Editing content

Everything on the page comes from **`lib/data.ts`**: profile, stats, experience,
education, certificates, projects, research, skills and testimonials. Change the data;
the components don't need to change.

- **CV download:** put the PDF at `public/cv/Anwar_Gashaw_CV.pdf`. The *Download CV*
  button appears on the next build.
- **Certificates & documents:** run
  `python scripts/import_documents.py <file.pdf | image.jpg ...>` (needs `pip install pymupdf`).
  Every PDF page or photo becomes a web-sized JPEG in `public/certificates/`. Then give each
  one a title, issuer and year in `lib/certificates.ts`; images without an entry show as
  "Document NN".
- **Project screenshots:** add images under `public/assets/`, import them in
  `lib/data.ts` and add them to the project's `cover` / `photos`.

## Structure

```
app/            layout (fonts, metadata) and the single page
components/     one file per section + ui/ primitives
lib/data.ts     all site content
public/         photo, screenshots, CV
```

The old `/projects`, `/works` and `/contact` routes redirect to their sections on the home page.

---

## 👤 Author

**Anwar Gashaw Yimam**: AI Engineer & Full-Stack Developer · MSc in Artificial Intelligence, Addis Ababa University

<p>
  <a href="https://my-portfolio-main-anwar.vercel.app"><img src="https://img.shields.io/badge/Portfolio-0f766e?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio"/></a>
  <a href="https://www.linkedin.com/in/anwar-gashaw-yimam-518335260/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://github.com/reyan2541"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>
</p>

## 📄 License

Released under the [MIT License](LICENSE). If this project helped you, consider giving it a ⭐.
