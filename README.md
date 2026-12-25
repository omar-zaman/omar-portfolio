# Omar Zaman's portfolio

The portfolio site of Omar Zaman, a React developer who works across the MERN stack. It has a homepage, a page for each project and a résumé. It is built with Next.js, TypeScript and Tailwind CSS, with one Three.js scene on the homepage.

This site was built with AI coding tools.

The facts, copy and design rules are in [docs/PORTFOLIO-BRIEF.md](docs/PORTFOLIO-BRIEF.md). Read it before changing anything.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` then `npm start` | Builds and serves the production site |
| `npm run lint` | Checks the code with ESLint |
| `npm test` | Builds the site, then tests it in Chromium at desktop and phone size |
| `npm run resume:pdf` | Builds the site, then saves the résumé as a PDF |

The last two need a browser. Install it once with `npx playwright install chromium`.

Before publishing, set the site's address as described in [.env.example](.env.example).

## Edit the content

All text and links are in `src/content`. Components contain no facts about Omar.

| File | Contents |
|---|---|
| `profile.ts` | Name, links, availability, and the hero, about and contact text |
| `projects.ts` | The projects and their pages |
| `experience.ts` | Jobs, education and hackathons |
| `skills.ts` | Skills, and the text of the four layers |
| `portrait.ts` | The portrait |

- If a fact is missing, give that item a `todo: "what is missing"` field. The site hides the item until the field is removed. Never write TODO in the text itself: the build fails.
- Screenshots go in `public/images/work/<project>` and are listed in `projects.ts` with their real width and height.
- The tests keep their own list of pages and links in `tests/site.ts`. Update it when you change an address or add a project.

## Update the résumé

The page at `/resume` is made from the files in `src/content`, so edit those first. Then run:

```bash
npm run resume:pdf
```

This replaces `public/resume/Omar-Zaman-Resume.pdf`, the file behind the "Download PDF" button. The résumé must fit on one page. If it does not, the command stops and keeps the old file.

## Replace the portrait

- **New photo:** save it over `public/images/omar-zaman.jpg`. Use a portrait shape of 3:4, such as 975 × 1300 pixels. If the photo shows something different, update `alt` in `src/content/portrait.ts`.
- **3D scan:** follow [public/models/README.md](public/models/README.md). The photo stays as the fallback.
