# Anwar Gashaw — Portfolio

Personal site: AI/ML engineer and full-stack developer.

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
