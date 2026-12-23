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
      tagline: "Time tracking for remote and hybrid teams",
      employment: {
        intro:
          "Companies with remote or hybrid employees need a way to manage projects and track time. StaffVertex is a live product built for them.",
        role: "Intern from June 2025, then React Developer from around December 2025 to November 2026",
        team: "Team work on Alphinex Solutions' own product. This page covers my part of it.",
      },
      credit: {
        text: "Professional work at Alphinex Solutions, sometimes using AI coding tools.",
      },
      myPart: [
        { text: "The landing, How It Works, About and Contact pages" },
        {
          text: "Three reports: members, projects, and time and activity. The time and activity report is live in the app.",
        },
        { text: "Work on the Members and Projects modules" },
        { text: "Bug fixes across the product" },
        { text: "Testing other developers' features with Playwright" },
        { text: "Occasional back-end work" },
      ],
      layers: [{ name: "Interface" }],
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
          section: "public-pages",
          item: "Landing",
        },
        {
          src: "/images/work/staffvertex/03-how-it-works.png",
          width: 1380,
          height: 648,
          alt: "How It Works page with setup steps beside the desktop timer",
          caption: "How It Works page",
          section: "public-pages",
          item: "How It Works",
        },
        {
          src: "/images/work/staffvertex/04-about.png",
          width: 1380,
          height: 679,
          alt: "About page with a clock graphic showing 7 hours 42 minutes recorded",
          caption: "About page",
          section: "public-pages",
          item: "About",
        },
        {
          src: "/images/work/staffvertex/05-contact.png",
          width: 1380,
          height: 795,
          alt: "Contact page with email addresses and a message form",
          caption: "Contact page",
          section: "public-pages",
          item: "Contact",
        },
        {
          todo: "Hidden: shows an empty workspace. Replace with a screenshot that has sample data.",
          src: "/images/work/staffvertex/06-time-and-activity-report.png",
          width: 1902,
          height: 892,
          alt: "Time and Activity report with date, member, project and task filters, summary totals and an empty results table",
          caption: "Time and Activity report, shown in an empty workspace",
        },
        {
          todo: "Hidden: shows an empty workspace. Replace with a screenshot that has sample data.",
          src: "/images/work/staffvertex/07-members.png",
          width: 1920,
          height: 888,
          alt: "Members page with status tabs, search, filters and one member card",
          caption: "Members module",
        },
        {
          todo: "Hidden: shows an empty workspace. Replace with a screenshot that has sample data.",
          src: "/images/work/staffvertex/08-projects.png",
          width: 1920,
          height: 894,
          alt: "Projects page with status tabs, filters, sorting and one project card",
          caption: "Projects module",
        },
      ],
      sections: [
        {
          id: "public-pages",
          heading: "The public pages",
          paragraphs: [
            "I worked on four pages of the StaffVertex website. These are the pages people can read before they sign in.",
          ],
          items: [
            {
              title: "Landing",
              text: "It opens with what the product does, as shown at the top of this page. Further down, a preview shows the web dashboard and the desktop timer together.",
            },
            {
              title: "How It Works",
              text: "It explains the setup in numbered steps, with the desktop timer beside them.",
            },
            {
              title: "About",
              text: "It introduces the product next to a clock graphic that shows a recorded working day.",
            },
            {
              title: "Contact",
              text: "It gives the email addresses for support and sales, and a form for sending a message.",
            },
          ],
        },
        {
          id: "reports",
          heading: "The reports",
          paragraphs: [
            "Inside the app, I worked on three reports: members, projects, and time and activity. The time and activity report is live in the app.",
            "I also worked on the Members and Projects modules, and fixed bugs across the product.",
          ],
        },
        {
          id: "testing",
          heading: "Testing with Playwright",
          paragraphs: [
            "I tested features that other developers had built, using Playwright. It is a tool that opens an app in a real browser, uses it as a person would, and checks the result.",
            "This taught me to look for what breaks before a user finds it.",
          ],
        },
        {
          id: "next",
          heading: "What I'd do next",
          paragraphs: [
            "I'd add more Playwright tests around the reports, so changes to the numbers are caught early.",
          ],
        },
      ],
    },
    {
      slug: "dataforge",
      name: "DataForge",
      type: "Team entry at HackData V2",
      summary:
        "A full-stack app that generates realistic test data and documents from a schema you design.",
      tagline: "Realistic test data from your own schema",
      credit: {
        text: "Team entry at HackData V2 with Asif Ali, built with AI coding tools.",
      },
      myPart: [
        { text: "I did most of the work myself, and Asif Ali assisted me." },
      ],
      resumePoints: [
        "Built most of a full-stack app that generates realistic test data from a schema you design.",
        "Kept linked tables consistent by generating parents first, then checking for broken links and duplicate keys.",
        "Ran jobs in a separate worker with BullMQ and Redis, so large jobs do not tie up the website.",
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
          section: "how-it-works",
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
        {
          id: "problem",
          heading: "The problem",
          paragraphs: [
            "Apps need realistic data for testing and demos. Writing it by hand is slow, using real customer data risks people's privacy, and random rows often break the links between tables. DataForge generates data that keeps those links intact.",
            "Take two linked tables, customers and orders. Every order belongs to a customer. If the test data has an order for a customer who does not exist, it no longer behaves like real data.",
          ],
        },
        {
          id: "how-it-works",
          heading: "How it works",
          paragraphs: [
            "You start with a schema, which is the plan for your data: the tables, their columns and the links between them. You can design it yourself, with a live diagram and preview, or describe what you need in plain language and let an AI assistant draft it.",
            "When you ask for data, the job goes into a queue, built with BullMQ on Redis. A separate worker takes jobs from the queue and processes them, so the website is not tied up by large jobs.",
            "The results can be exported as CSV, JSON, SQL, PDF or ZIP. The files go into S3-compatible storage, and each download link expires after 24 hours.",
          ],
        },
        {
          id: "hard-part",
          heading: "One hard part",
          paragraphs: [
            "The hard part was keeping linked tables consistent, then proving it with checks.",
            "In the example above, customers is the parent table and orders is the child. Each order stores the key of its customer. If the orders were generated first, there would be no customers for them to point at.",
            "So a planner puts the tables in order before generating them. Every parent comes before its children, which is how linked rows always point at real records.",
            "The rows are then checked batch by batch for broken links, duplicate keys and wrong null rates. A null rate is the share of values left empty in a column. Checking a link only means knowing which keys exist, so only key values are kept in memory, never the full table.",
          ],
          diagram: {
            caption: "How DataForge keeps linked tables consistent",
            steps: [
              {
                title: "Parent tables",
                text: "Generated first. For example, customers.",
              },
              {
                title: "Child tables",
                text: "Generated next. Each order points at a customer that already exists.",
              },
              {
                title: "Checks",
                text: "Look for broken links, duplicate keys and wrong null rates.",
              },
            ],
          },
        },
        {
          id: "next",
          heading: "What I'd do next",
          paragraphs: [
            "I'd put a public demo online so people can try it without setting it up.",
          ],
        },
      ],
    },
    {
      slug: "omam-fms",
      name: "Omam FMS",
      type: "Personal project",
      summary:
        "A factory management system for items, materials, suppliers, customers, orders, payments, stock and reports.",
      tagline: "A factory management system",
      credit: {
        text: "Personal project, with some features and fixes built using Cursor, an AI coding tool.",
      },
      myPart: [{ text: "I built the whole project on my own." }],
      resumePoints: [
        "Built a factory management system for orders, payments, stock and reports.",
        "Moved it from a separate Express server into Next.js, using a small adapter to keep the business logic.",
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
          section: "how-it-works",
        },
      ],
      sections: [
        {
          id: "problem",
          heading: "Why I built it",
          paragraphs: [
            "This was one of the first projects I built to practise my skills.",
            "A factory management system is good practice because its parts depend on each other. A sales order, for example, changes how much stock is available for the next one.",
          ],
        },
        {
          id: "how-it-works",
          heading: "How it works",
          paragraphs: [
            "Stock is tracked with three numbers: current, reserved and available. Creating a pending sales order reserves the stock it needs. Available stock is current stock minus reserved stock, so the same goods are not counted as free twice.",
            "The sample data below shows this. There are 120 steel shelves, 20 of them are reserved, and 100 are available.",
            "On the buying side, purchase orders update the stock of materials.",
            "The screens are built with React and Tailwind CSS. The data is stored in MongoDB through Mongoose, and NextAuth handles sign-in.",
          ],
        },
        {
          id: "hard-part",
          heading: "One hard part",
          paragraphs: [
            "The hard part was a migration. The project began with a separate Express server, and I moved it into Next.js in December 2025.",
            "The business logic lived in Express controllers, the functions that handle each request. A controller expects two objects from Express: `req`, which holds the request, and `res`, which sends the answer. A Next.js route handler does not provide them. It receives a standard `Request` and returns a `Response`.",
            "Instead of rewriting the controllers, I put a small adapter between the two. Inside each route handler, it gives the existing controller the `req` and `res` it expects. The business logic could stay, while the Express server, routes and middleware were removed.",
          ],
          diagram: {
            caption: "The path of a request after the migration",
            steps: [
              {
                title: "Next.js route handler",
                text: "Receives the request.",
              },
              {
                title: "Adapter",
                text: "Provides the `req` and `res` that Express would have given.",
              },
              {
                title: "Existing Express controller",
                text: "Runs the business logic that was kept.",
              },
              { title: "MongoDB", text: "Stores the data." },
            ],
          },
        },
        {
          id: "next",
          heading: "What I'd do next",
          paragraphs: [
            "I'd add automated tests for the stock rules, because every order depends on them.",
          ],
        },
      ],
    },
    {
      slug: "stacksight",
      name: "StackSight",
      type: "Personal project",
      summary:
        "A study tool for CSC103 Programming Fundamentals (Java), made for my classmates.",
      tagline: "A Java study tool for my classmates",
      credit: {
        text: "Personal project, built alone with AI coding tools.",
      },
      myPart: [{ text: "I built the whole project on my own." }],
      resumePoints: [
        "Built a Java study tool for my classmates, with 21 lessons, quizzes and progress tracking.",
        "Added an editor that runs a subset of Java in the browser, with no back end.",
      ],
      layers: [{ name: "Interface" }, { name: "Logic" }],
      stack: {
        items: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Zustand",
          "Framer Motion",
        ],
      },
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
          section: "how-it-works",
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
          section: "how-it-works",
        },
      ],
      sections: [
        {
          id: "problem",
          heading: "The problem",
          paragraphs: [
            "My classmates and I were struggling with Java in CSC103 Programming Fundamentals. I built StackSight to put lessons, quizzes and a place to run code in one tool.",
          ],
        },
        {
          id: "how-it-works",
          heading: "How it works",
          paragraphs: [
            "The material is split into 6 modules with 21 lessons, and each module has a quiz. A score below 60% flags the topic as weak, so a student knows which lesson to go back to.",
            "Students can also practise by writing code. The editor runs a subset of Java, which means a chosen part of the language and not all of it. The example at the top of this page uses arrays, a `for` loop and `printf`, and shows its output beside the code.",
            "Progress tracking shows how much of the course is done, and bookmarks keep things to return to. For a quick challenge there is Flash-Trace, which lasts 2 minutes.",
            "StackSight has no back end. The Java code runs in the student's browser, and is not sent to a server to be compiled.",
          ],
          diagram: {
            caption: "How a quiz leads back to the right lesson",
            steps: [
              { title: "Lesson", text: "Read about a topic." },
              { title: "Quiz", text: "Answer the questions for the module." },
              {
                title: "Weak-topic flag",
                text: "Added when the score is below 60%.",
              },
            ],
            returnLabel: "Back to the lesson",
          },
        },
        {
          id: "next",
          heading: "What I'd do next",
          paragraphs: [
            "I'd cover the rest of the Java course and add more practice exercises.",
          ],
        },
      ],
    },
  ],
};
