# Samuel Opaleye · Frontend Portfolio

A React and Vite portfolio for frontend internships and junior developer roles. It includes case studies for AgroConnect and Financial Tracker alongside three frontend experiments.

## Selected work

- AgroConnect is a frontend marketplace demonstration with a case study about buyer and merchant workflows.
- [Financial Tracker](https://financial-tracker-tau-murex.vercel.app/) is a browser-based personal ledger for income, expenses, and budgets in Nigerian naira. Its case study covers React state, LocalStorage, monthly summaries, and CSV export. The desktop and mobile WebP files in `public/projects/` are screenshots of the deployed app’s built-in demo, captured at 1440 × 1000 and 390 × 844 with sample transactions.

## Local development

Install a Node.js version supported by the Vite version in the lockfile. Run:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Use `npm.cmd` in PowerShell if local execution policy blocks `npm.ps1`. Vite prints the local URL. The preview command serves the latest production build from `dist/`.

## Structure

| Location | Purpose |
| --- | --- |
| `src/App.jsx` | Page layout, navigation, theme, bio, toolkit, timeline and contact |
| `src/components/Work.jsx` | Project cards, device preview and case studies |
| `src/components/Lab.jsx` | Product card, CSS playground and keyboard-operated experiment tabs |
| `src/components/DemoForm.jsx` | Reusable controlled form with validation, count and reset |
| `src/data/` | Profile, project and skill content |
| `src/index.css`, `src/App.css` | Theme tokens, typography, layouts, responsive and print rules |
| `public/` | Original SVG illustrations, favicon, toolkit icons and optional profile assets |

## Design and interactions

The studio design uses warm paper, cobalt, sage, marigold and peach, with editorial serif headings and sans-serif body copy. CSS custom properties drive the light and soft evening themes. The theme choice is stored locally. Reduced-motion settings disable smooth scrolling and transitions.

The product playground uses CSS container queries for simulated device widths, a quantity stepper, a calculated total and a wishlist toggle. The CSS playground updates spacing, radius, palette, arrangement and a copyable CSS snippet. Both forms validate entirely in browser memory. Contact delivery requires an actual service and a deliberate update to the demo submit handler and messaging.

## Update content

- Edit `src/data/profile.js` to change the introduction, timeline, GitHub URL, email or LinkedIn. Leave optional fields empty until you have the real values.
- Put a portrait in `public/` and set `portrait` to its relative path, such as `portrait.webp`. The portrait replaces the hero illustration.
- Put the actual CV PDF in `public/` and set `cv` to its relative path, such as `samuel-opaleye-cv.pdf`. This enables both download buttons. The résumé area also offers a printable portfolio layout.
- Edit `src/data/projects.js` when project details have been reviewed. Put real screenshots in `public/projects/` and set the relevant `screenshots` keys (`desktop`, `tablet`, `mobile`). Use values such as `projects/agroconnect-mobile.webp`. Include only available sizes. A selector appears when multiple sizes are supplied.
- Add reviewed links and case-study entries with `live`, `source` and `caseStudy`. A case study is an array of heading and paragraph pairs. Use `src/data/skills.js` to update the toolkit.

## Deployment

Build with `npm run build` and publish `dist/` on a static host. For Vercel, select the Vite preset and use `dist` as the output directory. For a subdirectory deployment, configure Vite's `base` to the public path before building. The portfolio uses section anchors and requires no server routes or environment secrets. Run the production preview before publishing and check the optional files and external destinations against their configured values.

GitHub Actions builds and deploys the portfolio to GitHub Pages on pushes to the main branch. The workflow supplies the repository subdirectory as Vite's base path.
