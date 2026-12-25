import type { Profile } from "./types";

export const profile: Profile = {
  name: "Omar Zaman",
  location: "Wah Cantt, Punjab, Pakistan",
  timeZone: "Asia/Karachi",
  headline: "React developer who works across the MERN stack",
  email: "omarzaman.1010@gmail.com",
  github: "https://github.com/omar-zaman",
  linkedin: "https://www.linkedin.com/in/omar-zaman-9b8356370/",
  availability:
    "Remote, 25–30 hours a week, from 4 PM Pakistan time. Start date by discussion",
  languages: [
    { name: "English", level: "professional" },
    { name: "Urdu", level: "fluent" },
  ],
  meta: {
    homeTitle: "Omar Zaman | React Developer (MERN Stack)",
    homeDescription:
      "Omar Zaman is a React developer who works across the MERN stack. See his projects and résumé. Available for remote work, 25–30 hours a week.",
    resumeDescription:
      "Résumé of Omar Zaman, a React developer who works across the MERN stack: experience, projects, skills and education.",
  },
  hero: {
    heading:
      "I’m Omar Zaman, a React developer who works across the MERN stack.",
    text: "I spent about 18 months at Alphinex Solutions, starting as an intern and moving up to React Developer. For about 12 of them I worked on StaffVertex, a live time-tracking product. I now study AI and am looking for remote work.",
    textLink: { label: "StaffVertex", href: "/work/staffvertex" },
    primaryAction: { label: "See my work", href: "#work" },
    secondaryAction: { label: "View résumé", href: "/resume" },
    availability: "Available for remote work, 25–30 hours a week",
  },
  about: {
    heading: "I like building things people around me need",
    text: "When my classmates and I were struggling with Java, I built StackSight, a study tool with lessons, quizzes and a place to run code. At StaffVertex I also tested other developers’ features with Playwright, which taught me to look for what breaks before a user finds it.",
  },
  contact: {
    heading: "Have a role or project in mind?",
    text: "Email is the best way to reach me.",
    hoursLine: "I start at 4 PM in Pakistan",
    startHour: 16,
  },
};
