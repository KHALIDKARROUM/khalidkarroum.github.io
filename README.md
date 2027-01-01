# Khalid Karroum — Portfolio

A portfolio for data science, machine learning, and backend projects, with an editorial, research-notebook design: warm paper, serif type, a single vermilion accent, and an interactive decision-threshold figure on the home page.

The home page introduces Khalid and showcases his existing projects, skills, education, and contact links. Each section also has a dedicated page in the shared layout, with a link back home. Project details include the problem, implementation, evaluation context, limitations, and source code. The charts on project rows are decorative illustrations, not reported evaluation results.

The theme button in the header switches between light (paper) and dark (ink) appearances and remembers the choice in your browser. Without a saved choice, the site follows the system setting. On narrow screens, the menu button opens the navigation.

The Console button in the header, or Ctrl+K (⌘K on a Mac), opens a small command line styled as a notebook. Visitors type commands such as `projects`, `show 2`, `open tailrisk`, `skills`, `availability`, or `cv`, and the answer appears below as a notebook cell. `help` lists every command. Any other word searches the projects and skills, and common commands also have short or French names (`ls`, `dispo`, `projets`).

## Pages

- `/` — introduction, about, skills, project gallery, and contact
- `/projects` — all eight projects, including Price Monitor
- `/projects/[slug]` — project details
- `/skills` — skill groups and technologies
- `/about` — personal introduction, interests, working approach, current study, and completed internship project
- `/contact` — email, browser-viewable CV, detailed internship availability, and contact links

## Local setup

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

For the Vercel build, run `npm run build:vercel`.

## Editing content

- `data/profile.ts` — name, role, availability, social accounts, and language levels
- `data/projects.ts` — project descriptions, technologies, evaluation, and repository links
- `data/skills.ts` — skill groups
- `data/education.ts` — education from baccalaureate to master’s studies and expected graduation
- `data/experience.ts` — professional experience, project responsibilities, and technologies
- `components/portfolio/console-commands.tsx` — console commands, their other names, and their answers
- `app/globals.css` — shared styles

The console reads the same data files as the pages, so its answers stay up to date. To add a command, add an entry to `commands`; it then appears in `help` and in Tab completion.

Email, LinkedIn, GitHub, and the CV are shown on the Contact page and in the shared contact links. Edit `data/profile.ts` to maintain contact details and the preferred start, duration, target roles, and remote/relocation preferences. An undefined work preference is shown as “To discuss”; set it only when confirmed. Keep education and experience dates tied to confirmed information.

The English CV is included at `public/Khalid-Karroum-CV.pdf`, and `resume.available` is enabled. The “View CV” links open the PDF in a new browser tab. Replace that file and update the version query in `resume.path` when the CV changes to avoid cached copies. The current PDF is the owner's December 2026 English CV with TailRisk added, and without the employer name, internship length, or photo. The version query is the first 12 characters of the file's SHA-256. The owner's earlier CV supplied the six-month duration shown in availability details; the owner later moved the start to February 2027. Employer names, workplace locations, and dates for the completed internship are intentionally omitted from the portfolio and public CV. The internship title describes the project work rather than a verified HR title.

Price Monitor screenshots were captured from a local run against its public historical snapshot, without supplier quotes. The case study's numbers are tied to `public/projects/price-monitor/evaluation.md`, an excerpt of the project's generated research results. They do not represent measured business impact.

TailRisk figures come from the project's `docs/img` folder, and its numbers from `results/summary.csv` and `results/robustness.csv` in the TailRisk repository. An optional `demo` URL in `data/projects.ts` adds a live-demo link to the case study, and `demoLabel` changes its text.

Blackjack RL figures and numbers come from the README of the blackjack-rl repository.

`skillEvidence` in `data/skills.ts` links demonstrated skills to relevant case-study sections. Unlinked items are labeled “Familiarity”. Power BI, PySpark, MLflow, and Airflow are omitted because the owner has not used them in a project yet.

New entries in `data/projects.ts` appear automatically in the project lists and detail routes.

## Deployment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the public site origin for metadata and the sitemap.

The default build uses Vinext for Sites/Cloudflare. Vercel uses `vercel.json` and the Next.js build. No database, external API, or secrets are required by the portfolio.

## Project content

Only include claims supported by the project repositories. Keep evaluation results with their context: Aegis-Credit’s reported results belong to its historical 2.1.0 demonstration and do not validate the corrected 2.2.0 model. The diabetes notebook is an educational project.
