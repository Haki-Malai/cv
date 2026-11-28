# Haki Malai’s CV

The personal CV at [hakimalai.com](https://hakimalai.com/) is written in React and TypeScript. Vite renders the complete résumé to HTML at build time. Its links, content, and print layout work with JavaScript disabled.

## Edit and build

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Edit `src/data/resume.ts` to update the CV. The React layout and its Tailwind screen and print utilities are in `src/Resume.tsx`. The Tailwind entry point, `src/styles/resume.css`, defines the theme and breakpoints and loads the local fonts. Public files keep their paths under `public/`, including the portrait and `/pdf/haki-malai-resume.pdf`. The PDF is maintained separately.

```sh
pnpm typecheck
pnpm build
pnpm check:site
```

The production build writes to `dist/`. Use `pnpm preview` to serve the built artifact locally.

## Analytics

Only production builds inline `src/analytics.js`. Each event is a same-origin GET to `/t.gif` with the page `path` and a random `view_id` held in memory for that document. The beacon uses no cookies or browser storage. With JavaScript disabled, the browser requests `/t.gif?nojs=1`.

| Event | Additional query parameters |
| --- | --- |
| `view` | `referrer` from `document.referrer`, incoming `utm_*` tags, `viewport` and `screen` as `widthxheight`, `lang`, `tz`, and `scheme`. |
| `engagement` | Cumulative foreground time in `visible_ms`, deepest visible page percentage in `max_scroll_pct`, and comma-separated section IDs in `sections`. Each snapshot closes a visible interval. Use the maximum duration and depth per `view_id` for reporting. |
| `outbound` | `target` contains the external origin and path, or `mailto:` for an email link. |
| `print` | Records the opening of print or print preview. |

## Deployment

Pull requests to `main` build and check the site. After the initial infrastructure setup, a successful build on `main` publishes its artifact to the production S3 bucket through GitHub OIDC and verifies the CloudFront response. For the initial release, pin GitHub Pages to the working Jekyll revision before merging the migration. The infrastructure repository contains the [release and rollback instructions](https://github.com/Haki-Malai/infra/blob/main/docs/cv.md).

The layout is adapted from [James Grant’s Modern Resume Theme](https://github.com/sproogen/modern-resume-theme). The original [MIT license](LICENSE) is preserved.
