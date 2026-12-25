import type { Experience } from "./types";

export const experience: Experience = {
  heading: "From intern to React Developer in about six months",
  jobs: [
    {
      company: "Alphinex Solutions",
      companyType: "IT solutions company",
      workplace: "Remote",
      period: "June 2025 – November 2026",
      summary: "Worked on StaffVertex, its own product, from November 2025.",
      roles: [
        {
          title: "React Developer",
          period: "around December 2025 – November 2026",
        },
        { title: "Intern", period: "June 2025 – around December 2025" },
      ],
      projectSlug: "staffvertex",
      resumePoints: [
        "Worked on the landing, How It Works, About and Contact pages.",
        "Worked on three reports: members, projects, and time and activity (the only one currently live).",
        "Contributed to the Members and Projects modules, and fixed bugs across the product.",
        "Tested other developers’ features with Playwright, and helped with occasional back-end work.",
        "Used AI coding tools for some of this work.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor’s degree in Artificial Intelligence",
      school: "COMSATS University Islamabad, Wah Campus",
      period: "September 2026 – August 2030 (expected)",
      status: "Currently in the first semester.",
    },
  ],
  hackathons: [
    {
      name: "HackData V2",
      place: "COMSATS",
      role: "Participant",
      entry: "Team entry: DataForge",
      projectSlug: "dataforge",
    },
  ],
};
