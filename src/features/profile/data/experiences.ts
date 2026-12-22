import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "freelance",
    companyName: "Freelance & Independent Builds",
    positions: [
      {
        id: "freelance-institutions",
        title: "Software & Web Developer",
        employmentPeriod: {
          start: "2026",
        },
        employmentType: "Freelance",
        icon: "code",
        description: `- Working on a freelance project for a chain of institutions.
- Building and deploying web applications such as [College KB](https://college-kb.vercel.app) and [Accupressure](https://accupressure-tau.vercel.app).
- Experimenting with Generative AI, RAG chatbots, and LLM fine-tuning.`,
        skills: [
          "JavaScript",
          "Python",
          "React",
          "Next.js",
          "Generative AI",
          "RAG",
          "LLM Fine-Tuning",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "campus-projects",
    companyName: "College & Campus Initiatives",
    positions: [
      {
        id: "college-kb-builder",
        title: "Creator — College KB",
        employmentPeriod: {
          start: "2026",
        },
        employmentType: "Open Source",
        icon: "code",
        description: `- Built [College KB](https://college-kb.vercel.app), a College Club Knowledge Base for storing senior members' knowledge in PDFs so junior members can easily access and use it.
- Built [cclub_activities-RAG-chatbot](https://github.com/Nikhil1m4/cclub_activities-RAG-chatbot) in Python to answer queries around club activities.`,
        skills: ["JavaScript", "Python", "RAG", "Knowledge Base", "Vercel"],
      },
      {
        id: "sports-dept-contributor",
        title: "Frontend Contributor — Sports Department Website",
        employmentPeriod: {
          start: "2026",
        },
        employmentType: "Contributor",
        icon: "code",
        description: `- Contributed frontend features and fixture views for the Sports Department website ([sports_depar_my_work](https://github.com/Nikhil1m4/sports_depar_my_work)).`,
        skills: ["JavaScript", "HTML", "CSS"],
      },
    ],
  },
  {
    id: "education",
    companyName: "Education",
    positions: [
      {
        id: "it-undergrad",
        title: "Bachelor's in Information Technology (Final Year)",
        employmentPeriod: {
          start: "2023",
          end: "2027",
        },
        icon: "education",
        description: `- Final-year Information Technology undergraduate focusing on Software Development and Machine Learning.
- Built academic and hands-on projects covering OOP & DBMS (Java + PostgreSQL), Machine Learning, Reinforcement Learning, and Data Analytics.`,
        skills: [
          "Software Development",
          "Machine Learning",
          "OOP",
          "DBMS",
          "Java",
          "PostgreSQL",
          "Python",
          "Reinforcement Learning",
        ],
      },
    ],
  },
];
