# AGENTS.md

Static personal CV for hakimalai.com, built with React 19, TypeScript, Tailwind CSS v4, and Vite 8. Requires Node.js ≥ 24 and the pnpm version pinned in `package.json`.

## Commands

```sh
pnpm install --frozen-lockfile
pnpm dev          # dev server (analytics omitted)
pnpm typecheck    # tsc --noEmit; the only static check, there is no linter
pnpm build        # production build to dist/
pnpm check:site   # asserts on dist/; run after `pnpm build`
pnpm preview      # serve dist/ locally
```

There is no unit test suite. CI (`.github/workflows/ci-workflow.yml`) runs `typecheck`, `build`, and `check:site` in that order; run the same three before handing off.

## Architecture

**React runs only at build time.** There is no client entry script and no hydration. The `render-cv` plugin in `vite.config.ts` hooks `transformIndexHtml` (`order: "pre"`) and replaces three placeholder comments in `index.html` with `renderToStaticMarkup` output:

- `<!--cv-metadata-->` → `src/Metadata.tsx` (title, OG/Twitter tags, canonical URL, JSON-LD, and the GTM loader in production builds only)
- `<!--cv-noscript-->` → GTM `<noscript>` iframe in production builds only
- `<!--cv-resume-->` → `src/Resume.tsx`

Components therefore cannot use state, effects, or event handlers; anything interactive needs plain HTML/CSS. The site must keep working with JavaScript disabled. Because rendering happens before Vite processes assets, references in the rendered markup (images, the stylesheet) still go through Vite's asset pipeline.

**Content vs. layout.** All CV text lives in `src/data/resume.ts` (the `resume` object and the `Project` type). `src/Resume.tsx` holds the layout as Tailwind utility strings, with shared class fragments (`container`, `row`, `contentRow`, `sectionTitle`, …) defined as constants at the top of the file.

**Styling** (`src/styles/resume.css`):
- Tailwind uses `source(none)` with explicit `@source` entries for `index.html` and `src/`, so classes written elsewhere are not generated.
- The root font size is 62.5% (`index.html`), so `1rem` = 10px in the arbitrary values.
- Breakpoint variants `tablet` (768px), `desktop` (992px), and `wide` (1200px) are custom and **screen-only**. Print layout is styled separately with `print:` variants, so layout changes usually need both.
- Icons are Font Awesome 5 SVGs used as CSS masks (`mask-[url(@fortawesome/...svg)]`), not the icon font.
- Theme colors: `ink`, `paper`, `rule`.

**`public/`** is copied to `dist/` at the same paths: portrait, favicon, and `/pdf/haki-malai-resume.pdf`. The PDF is maintained by hand and is not generated from the site.

## `check:site` invariants

`scripts/check-site.mjs` parses `dist/index.html` and fails when any of these changes:
- The canonical URL and the JSON-LD `url` must be `https://hakimalai.com/`.
- Section ids `about`, `education`, `projects`, and `hobbies-and-interests` must exist, and all ids must be unique. Project `id` values in `resume.ts` become heading ids.
- Production GTM markup must be present, so the check fails against a dev or non-production build.
- Every `<img>` and `<link>` asset, and every `url()` in the built CSS, must resolve to a local file in `dist/`; external assets are rejected.
- The CSS must contain `@media print` and a 768px min-width breakpoint.
- The built PDF must be byte-identical to `public/pdf/haki-malai-resume.pdf`.

## Deployment

CI triggers on the `main` branch: PRs build and check, and pushes to `main` upload `dist/` to S3 via GitHub OIDC, invalidate CloudFront, and verify the served `index.html` and `deployment.json`. The local default branch is currently `master`. Release and rollback steps live in the separate infra repo: https://github.com/Haki-Malai/infra/blob/main/docs/cv.md.

The layout is adapted from James Grant's Modern Resume Theme (MIT); keep the attribution comment in `resume.css` and the `LICENSE`.
