import type { Skills } from "./types";

export const skills: Skills = {
  heading: "What I work with",
  groups: [
    {
      name: "Interface",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Three.js",
      ],
    },
    {
      name: "Logic",
      items: ["Redux", "NextAuth", "AI integration (Vercel AI SDK, Gemini)"],
    },
    {
      name: "API",
      items: [
        "Node.js",
        "Express",
        "REST APIs",
        "BullMQ and Redis",
        "S3 file storage",
      ],
    },
    { name: "Database", items: ["MongoDB", "Mongoose", "Prisma"] },
    {
      name: "Across every layer",
      items: ["Playwright testing", "Git and GitHub"],
    },
  ],
  layers: {
    heading: "One screen, four layers",
    text: "What people click is only the top. I build the interface first, and I can follow a feature all the way down to the database.",
    items: [
      {
        name: "Interface",
        text: "What people see and use. React, Next.js, TypeScript, Tailwind CSS.",
      },
      {
        name: "Logic",
        text: "What happens when they use it. State, validation, sign-in and AI features.",
      },
      {
        name: "API",
        text: "How the front end asks for data. Node.js, Express, REST and background jobs.",
      },
      {
        name: "Database",
        text: "Where the data lives. MongoDB with Mongoose or Prisma.",
      },
    ],
  },
};
