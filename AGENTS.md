# AGENTS.md

Static personal CV for hakimalai.com, built with React 19, TypeScript, Tailwind CSS v4, and Vite 8. Requires Node.js ≥ 24 and the pnpm version pinned in `package.json`.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm dev          # dev server (analytics omitted)
pnpm typecheck    # tsc --noEmit; the only static check, there is no linter
pnpm pdf:build    # generates public/pdf/haki-malai-resume.pdf using Docker
pnpm pdf:check    # verifies the generated résumé using Poppler and Python's pypdf
pnpm build        # production build to dist/
pnpm check:site   # asserts on dist/; run after `pnpm build`
pnpm preview      # serve dist/ locally
```

There is no unit test suite. CI (`.github/workflows/ci-workflow.yml`) runs `typecheck`, `pdf:build`, `pdf:check`, `build`, and `check:site` in that order.

## Architecture

**React runs only at build time.** The `render-cv` plugin in `vite.config.ts` hooks `transformIndexHtml` (`order: "pre"`) and fills three placeholders in `index.html`. It uses `renderToStaticMarkup` for the two React components.

- `<!--cv-metadata-->` → `src/Metadata.tsx` (title, OG/Twitter tags, canonical URL, and JSON-LD)
- `<!--cv-resume-->` → `src/Resume.tsx`
- `<!--cv-analytics-->` → inline `src/analytics.js` and a `<noscript>` pixel after the CV, only in production builds

Components therefore cannot use state, effects, or event handlers; anything interactive needs plain HTML/CSS. The site must keep working with JavaScript disabled. Because rendering happens before Vite processes assets, references in the rendered markup (images, the stylesheet) still go through Vite's asset pipeline.

**Content vs. layout.** All CV text lives in `src/data/resume.ts` (the `resume` object and the `Project` type). `src/Resume.tsx` holds the layout as Tailwind utility strings, with shared class fragments (`container`, `row`, `contentRow`, `sectionTitle`, …) defined as constants at the top of the file.

**Styling** (`src/styles/resume.css`):
- Tailwind uses `source(none)` with explicit `@source` entries for `index.html` and `src/`, so classes written elsewhere are not generated.
- The root font size is 62.5% (`index.html`), so `1rem` = 10px in the arbitrary values.
- Breakpoint variants `tablet` (768px), `desktop` (992px), and `wide` (1200px) are custom and **screen-only**. Print layout is styled separately with `print:` variants, so layout changes usually need both.
- Icons are Font Awesome 5 SVGs used as CSS masks (`mask-[url(@fortawesome/...svg)]`), not the icon font.
- Theme colors: `ink`, `paper`, `rule`.

**`public/`** is copied to `dist/` at the same paths, including the portrait, favicon, and `/pdf/haki-malai-resume.pdf`. The PDF uses `src/data/resume.ts` and the LaTeX layout in `scripts/pdf/resume.tex`. Shared text is a string. An object with `web` and/or `pdf` selects wording for that output. Use the PDF commands above to regenerate it and verify the extracted text and layout.

## `check:site` invariants

`scripts/check-site.mjs` parses `dist/index.html` and fails when any of these changes:
- The canonical URL and the JSON-LD `url` must be `https://hakimalai.com/`.
- Section ids `about`, `education`, `projects`, and `hobbies-and-interests` must exist, and all ids must be unique. Project `id` values in `resume.ts` become heading ids.
- The production HTML must include the inline beacon and its `/t.gif?nojs=1` fallback. The built `/t.gif` must be a 1×1 GIF.
- Every `<img>` and `<link>` asset, and every `url()` in the built CSS, must resolve to a local file in `dist/`; external assets are rejected.
- The CSS must contain `@media print` and a 768px min-width breakpoint.
- The built PDF must be byte-identical to `public/pdf/haki-malai-resume.pdf`.

## Deployment

PRs targeting `main` build and check the site and PDF. On `main`, CI commits the generated PDF when it changes, records the resulting revision in `deployment.json`, and publishes the checked site to S3 via GitHub OIDC. It invalidates CloudFront and verifies the served HTML, PDF, and deployment marker. Release and rollback steps live in the [infra repository](https://github.com/Haki-Malai/infra/blob/main/docs/cv.md).

The layout is adapted from James Grant's Modern Resume Theme (MIT); keep the attribution comment in `resume.css` and the `LICENSE`.
