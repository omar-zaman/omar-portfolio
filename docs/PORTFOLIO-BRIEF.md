# Portfolio brief: Omar Zaman

This file is the single source of truth for the site. Save it as `docs/PORTFOLIO-BRIEF.md`.
If a prompt, a habit or a template disagrees with this file, this file wins.

## 1. Goal

Win interviews for remote part-time and contract roles as a React Developer or MERN Stack Developer, in Pakistan and internationally.

A visitor should be able to do these three things quickly:

1. Understand within a few seconds what Omar does.
2. See proof: a live product, real code, clear explanations.
3. Contact him or open his résumé from any page.

Readers: recruiters (30-second scan), engineering managers (read one case study, open GitHub), founders of small teams.

## 2. Rules that never change

- **Never invent facts.** No made-up numbers, quotes, clients, users, awards, dates or skills. If a fact is missing, keep it as a `TODO` in the content files and hide that item on the site. Never show the word TODO to visitors.
- Do not call Omar an "expert", "senior", "passionate" or "ninja". No skill bars or percentages.
- Say openly where AI coding tools were used.
- Copy is plain English, first person, short sentences. No slogans.
- The site shows curly apostrophes (’). This file may use straight ones.
- One contact form, on `/contact`. The email address is also shown as a plain `mailto:` link. No phone number.
- No loading screen, custom cursor, scroll hijacking, autoplay sound, particle background, glassmorphism, purple gradient or typing effect.
- One 3D centrepiece only. Everything on the site must work without it.
- No CMS, database, authentication, blog or dark-mode toggle.

## 3. Facts

| Item | Value |
|---|---|
| Name | Omar Zaman |
| Location | Wah Cantt, Punjab, Pakistan (UTC+5 all year) |
| Headline | React developer who works across the MERN stack |
| Email | omarzaman.1010@gmail.com |
| GitHub | https://github.com/omar-zaman |
| LinkedIn | https://www.linkedin.com/in/omar-zaman-9b8356370/ |
| Availability | Remote, 25–30 hours a week, from 4 PM Pakistan time. Start date by discussion |
| Languages | English (professional), Urdu (fluent) |

**Experience: Alphinex Solutions, remote, June 2025 – November 2026**
IT solutions company. Omar worked on StaffVertex, its own product, from November 2025. StaffVertex was in development before its 2026 launch.
- React Developer, around December 2025 – November 2026
- Intern, June 2025 – around December 2025

**Education**
- Bachelor's degree in Artificial Intelligence, COMSATS University Islamabad, Wah Campus. September 2026 – August 2030 (expected). Currently in the first semester.

**Hackathon**
- HackData V2, at COMSATS. Participant, team entry: DataForge.

**Skills, grouped by layer**
- Interface: React, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Three.js
- Logic: Redux, NextAuth, AI integration (Vercel AI SDK, Gemini)
- API: Node.js, Express, REST APIs, BullMQ and Redis, S3 file storage
- Database: MongoDB, Mongoose, Prisma
- Across every layer: Playwright testing, Git and GitHub

Do not list Recharts as a skill.

## 4. Homepage copy

**Hero**
- H1: I'm Omar Zaman, a React developer who works across the MERN stack.
- Text: I spent about 18 months at Alphinex Solutions, starting as an intern and moving up to React Developer. For about 12 of them I worked on StaffVertex, a live time-tracking product. I now study AI and am looking for remote work.
- Buttons: "See my work" (to #work), "View résumé" (to /resume)
- Availability line: Available for remote work, 25–30 hours a week

**Every layer**
- Heading: One screen, four layers
- Text: What people click is only the top. I build the interface first, and I can follow a feature all the way down to the database.
- Interface: What people see and use. React, Next.js, TypeScript, Tailwind CSS.
- Logic: What happens when they use it. State, validation, sign-in and AI features.
- API: How the front end asks for data. Node.js, Express, REST and background jobs.
- Database: Where the data lives. MongoDB with Mongoose or Prisma.

**Work**
- Heading: Selected work
- Order: StaffVertex, DataForge, Omam FMS, StackSight. StaffVertex gets the most space. The four must not look like a grid of identical cards.

**Experience**
- Heading: From intern to React Developer in about six months
- Content: the experience, education and hackathon facts above.

**Skills**
- Heading: What I work with

**About**
- Heading: I like building things people around me need
- Text: When my classmates and I were struggling with Java, I built StackSight, a study tool with lessons, quizzes and a place to run code. At StaffVertex I also tested other developers' features with Playwright, which taught me to look for what breaks before a user finds it.
- Portrait: see section 8.

**Contact**
- Heading: Have a role or project in mind?
- Text: Email is the best way to reach me.
- Hours line: "I start at 4 PM in Pakistan", then the same time converted to the visitor's time zone.
- The large email address is a `mailto:` link. The "Write an email" button goes to `/contact`.

### Contact page (`/contact`)

The "Contact" link in the header goes here.

- H1: Have a role or project in mind?
- Text: Tell me a little about it. Your message comes straight to my inbox.
- Then the availability line from the hero, the hours line from the Contact section, and "Prefer your own email app?" with the email address as a `mailto:` link.
- Search description: Send a message to Omar Zaman, a React developer who works across the MERN stack. Available for remote work, 25–30 hours a week.

The form has three required fields: Name (100 characters at most), Email (254) and Message (5000).

- Button: "Send message". While sending: "Sending…"
- Sent: Thanks, your message has been sent.
- Not sent: Your message could not be sent. Please try again, or email me directly. ("email me directly" is a `mailto:` link.)
- Empty fields: Enter your name. / Enter your email address. / Write a message.
- Wrong email: Enter an email address like name@example.com.
- Too long: Use 100 characters or fewer. (254 for the email, 5000 for the message.)

Messages are sent to Omar's email address through Resend, as plain text. They are not stored on the site or written to its logs.

## 5. Projects
Screenshots, alt text and captions are listed in docs/SCREENSHOTS.md.

Each project page follows the same order: summary, my part, the problem, how it works, one hard part, result, what I'd do next, links. Leave out any part that has no confirmed facts.

### StaffVertex (`/work/staffvertex`)
- Type: professional work at Alphinex Solutions. Link: https://www.staffvertex.com/
- What it is: time tracking and project management for remote and hybrid teams, with a desktop app and a web dashboard.
- Omar's part: the landing, How It Works, About and Contact pages; three reports (members, projects, and time and activity); work on the Members and Projects modules; bug fixes across the product; testing other developers' features with Playwright; occasional back-end work.
- Reports: of the three, the time and activity report is currently live.
- Credit line: "Professional work at Alphinex Solutions, sometimes using AI coding tools."
- Layers: Interface.
- Screenshots: allowed. Use the landing, dashboard preview, How It Works, About and Contact images. Do not use app screenshots (reports, members, projects) until they are retaken with sample data.
- Problem: companies with remote or hybrid employees need a way to manage projects and track time.
- Left out by choice: stack, hard part, result, details of back-end work.
- What I'd do next: "I'd add more Playwright tests around the reports, so changes to the numbers are caught early."

### DataForge (`/work/dataforge`)
- Type: team entry at HackData V2. Code: https://github.com/omar-zaman/dataforge
- Credit line: "Team entry at HackData V2 with Asif Ali, built with AI coding tools."
- What it is: a full-stack app that generates realistic test data and documents from a schema you design.
- How it works (checked in the code):
  - Users design tables and the links between them, with a live diagram and preview.
  - The planner orders tables so that every parent is generated before its children. This is how linked rows always point at real records.
  - Jobs go into a BullMQ queue on Redis. A separate worker processes them, so the website is not tied up by large jobs.
  - Rows are checked batch by batch for broken links, duplicate keys and wrong null rates. Only key values are kept in memory, never the full table.
  - Exports: CSV, JSON, SQL, PDF and ZIP, stored in S3-compatible storage with download links that expire after 24 hours.
  - An AI assistant drafts a schema from a plain-language description.
- Hard part to feature: keeping linked tables consistent, then proving it with the checks.
- Stack: Next.js, React, TypeScript, Tailwind CSS, MongoDB, Prisma, NextAuth, BullMQ, Redis, S3, Vercel AI SDK, Gemini.
- Layers: all four. No live demo, so show screenshots and a code link.
- Omar's part: he did most of the work himself, and Asif Ali assisted. There were no other team members.
- Problem: "Apps need realistic data for testing and demos. Writing it by hand is slow, using real customer data risks people's privacy, and random rows often break the links between tables. DataForge generates data that keeps those links intact."
- Left out by choice: result.
- What I'd do next: "I'd put a public demo online so people can try it without setting it up."

### Omam FMS (`/work/omam-fms`)
- Type: personal project. Code: https://github.com/omar-zaman/omam-fms
- What it is: a factory management system for items, materials, suppliers, customers, orders, payments, stock and reports.
- How it works (checked in the code):
  - Creating a pending sales order reserves stock. Available stock is current stock minus reserved stock.
  - Purchase orders update material stock.
  - It began with a separate Express server and was moved into Next.js in December 2025.
- Hard part to feature: the migration. A small adapter gives the existing Express controllers the `req` and `res` they expect inside Next.js route handlers. The business logic could stay, while the Express server, routes and middleware were removed.
- Stack: Next.js, React, JavaScript, Tailwind CSS, MongoDB, Mongoose, NextAuth.
- Layers: all four.
- Why: one of the first projects Omar built to practise his skills.
- Credit line: "Personal project, with some features and fixes built using Cursor, an AI coding tool."
- Nobody uses it. Never suggest that it is in real use.
- Omar's part: he built the whole project on his own.
- What I'd do next: "I'd add automated tests for the stock rules, because every order depends on them."

### StackSight (`/work/stacksight`)
- Type: personal project. Live: https://stack-sight-omega.vercel.app/
- What it is: a study tool for CSC103 Programming Fundamentals (Java), made for Omar's classmates.
- Content: 6 modules, 21 lessons, a quiz for each module, progress tracking, weak-topic flags for modules with a quiz score below 60%, bookmarks, a 2-minute Flash-Trace challenge, and an editor that runs a subset of Java in the browser.
- No back end.
- Layers: Interface and Logic.
- Omar's part: he built the whole project on his own.
- Credit line: "Personal project, built alone with AI coding tools."
- Left out by choice: hard part, classmate quote.
- Stack (from its package.json): Next.js, React, TypeScript, Tailwind CSS, Zustand, Framer Motion. Do not add Zustand or Framer Motion to the Skills section.
- What I'd do next: "I'd cover the rest of the Java course and add more practice exercises."

## 6. Visual design

Mood: calm, precise, technical. The palette comes from Omar's portrait: charcoal suit, white shirt, blue tie. Dark sections frame the page (hero, layers, contact). Light sections are for reading.

| Token | Hex | Use |
|---|---|---|
| `ink` | #151B25 | Dark section background |
| `ink-raised` | #1E2633 | Raised surface on dark |
| `paper` | #F3F5F8 | Light section background |
| `white` | #FFFFFF | Raised surface on light |
| `text` | #18202C | Text on light |
| `text-muted` | #526072 | Secondary text on light |
| `text-inverse` | #EDF1F6 | Text on dark |
| `text-inverse-muted` | #A3AFBF | Secondary text on dark |
| `blue` | #2A5792 | Links and buttons on light |
| `blue-light` | #8DB4E8 | Links and accents on dark |
| `amber` | #E5A443 | Highlights on dark only |
| `amber-dark` | #8A5A0B | The rare highlight on light |

Every text pair above passes WCAG AA. Do not use `amber` for text on a light background.

- Type: Hanken Grotesk for everything, IBM Plex Mono only for code and file paths. Load both with `next/font/google`.
- H1 between 40px and 76px, tight line height, no more than about 18 words. Body 17–18px, lines no longer than 68 characters.
- 12-column grid, 1200px maximum width, 20px side margin on phones. Left-aligned by default.
- Corners 6px. Thin borders rather than shadows.
- Movement: 200–500ms, ease-out, small distances. Only the hero has an entrance animation.
- Avoid: small uppercase labels above headings, numbered section labels, rows of icon cards, gradient text, badge pills everywhere.

## 7. The 3D centrepiece: "Every layer"

One interface panel, seen at an angle. As the visitor scrolls through the "One screen, four layers" section, it separates vertically into four slabs.

| Slab | How it looks |
|---|---|
| Interface | A small dashboard: header bar, chart bars, list rows |
| Logic | Connected nodes |
| API | Rows of request bars |
| Database | Stacked table rows |

- Built from simple shapes in code. No model, texture or HDR download.
- Colours: ink slabs, blue-light details, amber only on the active slab.
- Real HTML text explains each layer next to it. The canvas is decorative and has `aria-hidden="true"`.
- Normal page scrolling drives it through a sticky section. Never block or slow the scroll.
- Each project page shows a small flat SVG version with the layers Omar worked on filled in.

**Performance**
- The hero text must never wait for 3D.
- Show an SVG first, which opens with the scroll in the same way. Load the canvas with a dynamic import when the browser is idle and the section is near.
- `frameloop="demand"`, pixel ratio capped at 1.5, no shadows, no post-processing.
- Keep the SVG and never load Three.js when: reduced motion is on, WebGL is missing, or data saver is on.

## 8. Portrait: photo now, 3D scan later

- Photo: `public/images/omar-zaman.jpg` (975 × 1300).
- One component, `Portrait`, is controlled by one file, `src/content/portrait.ts`:

```ts
export const portrait = {
  mode: "photo" as "photo" | "bust" | "body",
  photo: "/images/omar-zaman.jpg",
  alt: "Omar Zaman wearing a grey suit and blue tie",
  model: "/models/omar.glb",
  scale: 1,
  position: [0, 0, 0] as [number, number, number],
  rotationY: 0,
  idleClip: "Idle",
  greetClip: "Wave",
};
```

- `photo`: the photo tilts by up to 4 degrees towards the pointer, with the frame behind it moving slightly less. CSS only.
- `bust`: a head-and-shoulders scan that turns gently towards the pointer.
- `body`: a rigged full-body model that plays the idle clip, and the greet clip once when it first comes into view.
- The photo is always shown first. It stays if the model is missing, fails to load, or the visitor has reduced motion, data saver or no WebGL.

## 9. Structure

```
docs/PORTFOLIO-BRIEF.md
public/images/  public/models/  public/resume/
src/app/                 layout, home, work/[slug], resume, contact, not-found, sitemap, robots, opengraph-image
src/components/layout/   header, footer, section
src/components/home/     homepage sections
src/components/work/     project page parts, layer map
src/components/contact/  contact form
src/components/three/    layer scene, model portrait, capability check
src/components/ui/       button, link
src/content/             profile, experience, skills, projects, portrait (typed data)
src/lib/                 small helpers
tests/                   Playwright tests
```

- Server Components by default. Add `"use client"` only to the small pieces that need it.
- All facts live in `src/content`. Components never contain facts about Omar.

## 10. Definition of done

- Lighthouse on mobile, production build: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100.
- LCP under 2.5s, CLS under 0.1, INP under 200ms.
- Works from 320px to 1920px, by keyboard alone, with reduced motion, and without WebGL.
- No axe violations, console errors, TypeScript errors or lint errors.
- Every link works and every statement appears in this brief.
