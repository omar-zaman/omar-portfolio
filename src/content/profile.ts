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
    contactDescription:
      "Send a message to Omar Zaman, a React developer who works across the MERN stack. Available for remote work, 25–30 hours a week.",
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
  contactPage: {
    text: "Tell me a little about it. Your message comes straight to my inbox.",
    emailPrompt: "Prefer your own email app?",
    form: {
      fields: {
        name: {
          label: "Name",
          missing: "Enter your name.",
          tooLong: "Use 100 characters or fewer.",
        },
        email: {
          label: "Email",
          missing: "Enter your email address.",
          invalid: "Enter an email address like name@example.com.",
          tooLong: "Use 254 characters or fewer.",
        },
        message: {
          label: "Message",
          missing: "Write a message.",
          tooLong: "Use 5000 characters or fewer.",
        },
      },
      submit: "Send message",
      submitting: "Sending…",
      sent: "Thanks, your message has been sent.",
      failed: {
        text: "Your message could not be sent. Please try again, or email me directly.",
        linkLabel: "email me directly",
      },
    },
  },
};
