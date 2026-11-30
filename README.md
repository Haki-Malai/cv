# Haki Malai’s CV

The personal CV at [hakimalai.com](https://hakimalai.com/) is written in React and TypeScript. Vite renders the complete résumé to HTML at build time. Its links, content, and print layout work with JavaScript disabled.

## Edit and build

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Edit `src/data/resume.ts` to update the CV. The React layout and its Tailwind screen and print utilities are in `src/Resume.tsx`. The Tailwind entry point, `src/styles/resume.css`, defines the theme and breakpoints and loads the local fonts.

```sh
pnpm typecheck
pnpm build
pnpm check:site
```

The production build writes to `dist/`. Use `pnpm preview` to serve the built artifact locally.

## Downloadable résumé

The [PDF](public/pdf/haki-malai-resume.pdf) uses the same job dates, contact details, and degree as the website. For accomplishments and education paragraphs, use a string for shared wording, `{ web, pdf }` for different wording, or an object with just one of those fields for a line specific to that edition. Skills and languages appear in the PDF. The LaTeX layout lives in `scripts/pdf/resume.tex`.

To preview a content change locally, start Docker and install Poppler (`brew install poppler` on macOS or `apt install poppler-utils` on Debian/Ubuntu). Install `pypdf==6.10.0` in your active Python 3 environment for the independent reading-order check.

```sh
pnpm pdf:build
pnpm pdf:check
```

The first build pulls a pinned TeX Live image. Generation writes to `public/pdf/haki-malai-resume.pdf`. The check compares its extracted text with the selected content and verifies fonts, reading order, printable margins, page breaks, and the three-page limit. The normal site build copies the tracked PDF into `dist/`.

## Analytics

Only production builds inline `src/analytics.js`. Each event is a same-origin GET to `/t.gif` with the page `path` and a random `view_id` held in memory for that document. The beacon uses no cookies or browser storage. With JavaScript disabled, the browser requests `/t.gif?nojs=1`.

| Event | Additional query parameters |
| --- | --- |
| `view` | `referrer` from `document.referrer`, incoming `utm_*` tags, `viewport` and `screen` as `widthxheight`, `lang`, `tz`, and `scheme`. |
| `engagement` | Cumulative foreground time in `visible_ms`, deepest visible page percentage in `max_scroll_pct`, and comma-separated section IDs in `sections`. Each snapshot closes a visible interval. Use the maximum duration and depth per `view_id` for reporting. |
| `outbound` | `target` contains the external origin and path, or `mailto:` for an email link. |
| `print` | Records the opening of print or print preview. |

## Deployment

Pull requests to `main` generate and check the résumé and site. The workflow artifact includes the PDF under `pdf/` for review. On `main`, a job with `contents: write` commits the checked PDF when its bytes change. The same run deploys the checked site and records the resulting commit in `deployment.json`. A newer revision of `main` takes precedence. The production job publishes to S3 through GitHub OIDC and verifies the served HTML, PDF, and deployment marker through CloudFront.

For the initial release, pin GitHub Pages to the working Jekyll revision before merging the migration. The infrastructure repository contains the [release and rollback instructions](https://github.com/Haki-Malai/infra/blob/main/docs/cv.md).

The layout is adapted from [James Grant’s Modern Resume Theme](https://github.com/sproogen/modern-resume-theme). The original [MIT license](LICENSE) is preserved.
