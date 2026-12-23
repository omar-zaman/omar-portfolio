import type { Work } from "./types";

export const work: Work = {
  heading: "Selected work",
  projects: [
    {
      slug: "staffvertex",
      name: "StaffVertex",
      type: "Professional work at Alphinex Solutions",
      summary:
        "Time tracking and project management for remote and hybrid teams, with a desktop app and a web dashboard.",
      credit: { todo: "Credit line, including whether AI coding tools were used." },
      myPart: [
        { text: "The landing, How It Works, About and Contact pages" },
        { text: "Reports inside the app" },
        { todo: "Which reports did you build or work on?" },
        { text: "Bug fixes across the product" },
        { text: "Testing other developers' features with Playwright" },
        { text: "Occasional back-end work" },
      ],
      layers: [
        { name: "Interface" },
        { name: "API", todo: "Confirm whether your back-end work counts as API." },
      ],
      stack: { todo: "Which tools were used?" },
      links: [{ label: "Live site", href: "https://www.staffvertex.com/" }],
      images: [
        {
          src: "/images/work/staffvertex/01-home.png",
          width: 1380,
          height: 518,
          alt: 'StaffVertex landing page with the headline "Free to start. Time tracking and project management for teams" beside a laptop showing the product',
          caption: "Landing page",
          lead: true,
        },
        {
          src: "/images/work/staffvertex/02-home-dashboard.png",
          width: 1050,
          height: 620,
          alt: "Landing page section showing a time-tracked bar chart, weekly summary and the desktop timer",
          caption: "Product preview on the landing page, with sample data",
        },
        {
          src: "/images/work/staffvertex/03-how-it-works.png",
          width: 1380,
          height: 648,
          alt: "How It Works page with setup steps beside the desktop timer",
          caption: "How It Works page",
        },
        {
          src: "/images/work/staffvertex/04-about.png",
          width: 1380,
          height: 679,
          alt: "About page with a clock graphic showing 7 hours 42 minutes recorded",
          caption: "About page",
        },
        {
          src: "/images/work/staffvertex/05-contact.png",
          width: 1380,
          height: 795,
          alt: "Contact page with email addresses and a message form",
          caption: "Contact page",
        },
      ],
      sections: [
        { id: "problem", todo: "What problem did your work solve?" },
        {
          id: "hard-part",
          todo: "One hard bug or feature, and how it was solved.",
        },
        { id: "result", todo: "Any result that can be backed up." },
        { id: "next", todo: "What would you do next?" },
      ],
    },
    {
      slug: "dataforge",
      name: "DataForge",
      type: "Team entry at HackData V2",
      summary:
        "A full-stack app that generates realistic test data and documents from a schema you design.",
      credit: {
        text: "Team entry at HackData V2 with Asif Ali, built with AI coding tools.",
      },
      myPart: [
        {
          todo: "Confirm any other team members, and exactly which parts were yours.",
        },
      ],
      layers: [
        { name: "Interface" },
        { name: "Logic" },
        { name: "API" },
        { name: "Database" },
      ],
      stack: {
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "MongoDB",
          "Prisma",
          "NextAuth",
          "BullMQ",
          "Redis",
          "S3",
          "Vercel AI SDK",
          "Gemini",
        ],
      },
      links: [
        { label: "Code", href: "https://github.com/omar-zaman/dataforge" },
      ],
      images: [
        {
          src: "/images/work/dataforge/01-schema-designer.png",
          width: 1600,
          height: 935,
          alt: "DataForge schema designer listing the columns of a customers table",
          caption: "Schema designer, using the project's demo schema",
        },
        {
          src: "/images/work/dataforge/02-table-diagram.png",
          width: 1290,
          height: 470,
          alt: "Diagram linking the customers table to the orders table",
          caption: "Live diagram of linked tables",
          lead: true,
        },
      ],
      sections: [
        { id: "problem", todo: "What problem were you solving?" },
        {
          id: "how-it-works",
          heading: "How it works",
          points: [
            "Users design tables and the links between them, with a live diagram and preview.",
            "The planner orders tables so that every parent is generated before its children. This is how linked rows always point at real records.",
            "Jobs go into a BullMQ queue on Redis. A separate worker processes them, so the website is not tied up by large jobs.",
            "Rows are checked batch by batch for broken links, duplicate keys and wrong null rates. Only key values are kept in memory, never the full table.",
            "Exports: CSV, JSON, SQL, PDF and ZIP, stored in S3-compatible storage with download links that expire after 24 hours.",
            "An AI assistant drafts a schema from a plain-language description.",
          ],
        },
        {
          id: "hard-part",
          heading: "One hard part",
          paragraphs: [
            "Keeping linked tables consistent, then proving it with the checks.",
          ],
        },
        { id: "result", todo: "Any result that can be backed up." },
        { id: "next", todo: "What would you do next?" },
      ],
    },
    {
      slug: "omam-fms",
      name: "Omam FMS",
      type: "Personal project",
      summary:
        "A factory management system for items, materials, suppliers, customers, orders, payments, stock and reports.",
      credit: { todo: "Credit line, including whether AI coding tools were used." },
      myPart: [{ todo: "Confirm that you built all of it yourself." }],
      layers: [
        { name: "Interface" },
        { name: "Logic" },
        { name: "API" },
        { name: "Database" },
      ],
      stack: {
        items: [
          "Next.js",
          "React",
          "JavaScript",
          "Tailwind CSS",
          "MongoDB",
          "Mongoose",
          "NextAuth",
        ],
      },
      links: [{ label: "Code", href: "https://github.com/omar-zaman/omam-fms" }],
      images: [
        {
          src: "/images/work/omam-fms/01-dashboard.png",
          width: 1600,
          height: 665,
          alt: "Omam FMS dashboard with totals, a sales and purchases chart and stock status",
          caption: "Dashboard, shown with sample data",
          lead: true,
        },
        {
          src: "/images/work/omam-fms/02-inventory.png",
          width: 1600,
          height: 500,
          alt: "Inventory table with current, reserved and available stock for six items",
          caption: "Reserved and available stock, shown with sample data",
        },
      ],
      sections: [
        { id: "problem", todo: "Who or what inspired it?" },
        {
          id: "how-it-works",
          heading: "How it works",
          points: [
            "Creating a pending sales order reserves stock. Available stock is current stock minus reserved stock.",
            "Purchase orders update material stock.",
            "It began with a separate Express server and was moved into Next.js in December 2025.",
          ],
        },
        {
          id: "hard-part",
          heading: "One hard part",
          paragraphs: [
            "The migration. A small adapter gives the existing Express controllers the `req` and `res` they expect inside Next.js route handlers. The business logic could stay, while the Express server, routes and middleware were removed.",
          ],
        },
        { id: "result", todo: "Does anyone use it?" },
        { id: "next", todo: "What would you do next?" },
      ],
    },
    {
      slug: "stacksight",
      name: "StackSight",
      type: "Personal project",
      summary:
        "A study tool for CSC103 Programming Fundamentals (Java), made for my classmates.",
      credit: { todo: "Credit line, including whether AI coding tools were used." },
      myPart: [{ todo: "Confirm that you built all of it yourself." }],
      layers: [{ name: "Interface" }, { name: "Logic" }],
      stack: { todo: "What is the exact stack?" },
      links: [
        { label: "Live site", href: "https://stack-sight-omega.vercel.app/" },
      ],
      images: [
        {
          src: "/images/work/stacksight/01-dashboard.png",
          width: 1394,
          height: 864,
          alt: "StackSight dashboard with six Java modules and progress bars",
          caption: "Course dashboard",
        },
        {
          src: "/images/work/stacksight/02-java-sandbox.png",
          width: 1394,
          height: 864,
          alt: "Java code on the left and its printed receipt output on the right",
          caption: "Running Java in the browser",
          lead: true,
        },
        {
          src: "/images/work/stacksight/03-lesson.png",
          width: 1380,
          height: 864,
          alt: "Lesson on relational operators with a table and highlighted notes",
          caption: "A lesson page",
        },
      ],
      sections: [
        {
          id: "problem",
          heading: "The problem",
          paragraphs: ["My classmates and I were struggling with Java."],
        },
        {
          id: "how-it-works",
          heading: "How it works",
          points: [
            "6 modules and 21 lessons",
            "A quiz for each module",
            "Progress tracking",
            "Weak-topic flags for scores below 60%",
            "Bookmarks",
            "A 2-minute Flash-Trace challenge",
            "An editor that runs a subset of Java in the browser",
            "No back end",
          ],
        },
        { id: "hard-part", todo: "One hard part, and how you solved it." },
        {
          id: "result",
          todo: "A classmate quote, if you have permission to use it.",
        },
        { id: "next", todo: "What would you do next?" },
      ],
    },
  ],
};
