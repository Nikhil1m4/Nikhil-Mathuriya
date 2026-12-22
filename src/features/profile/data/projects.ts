import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "sentinel-rag",
    title: "Sentinel RAG",
    period: { start: "2026" },
    link: "https://github.com/Nikhil1m4/Sentinel_RAG",
    skills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Supabase Storage",
      "PyMuPDF",
      "FlashRank",
      "Groq",
    ],
    isExpanded: true,
    description: `Role-Aware Hybrid RAG & PDF Knowledge Base Management System.
- Built with **FastAPI**, **PostgreSQL** (\`pgvector\` + \`tsvector\`), **Supabase Storage**, **PyMuPDF**, **FlashRank**, and **Groq** dual-model routing (\`openai/gpt-oss-20b\` → \`openai/gpt-oss-120b\`)
- Implements human-in-the-loop PDF approval, pre-retrieval RBAC & anti-IDOR PDF streaming, atomic admin chunk CRUD, self-healing retrieval, and input/output security guardrails
- Tracks per-stage latency and cost observability across retrieval and generation`,
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=Sentinel+RAG",
  },
  {
    id: "grievly",
    title: "Grievly",
    period: { start: "2026" },
    skills: [],
    isExpanded: true,
    description: `Grievance management application.`,
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=Grievly",
  },
  {
    id: "pracheen-arogya",
    title: "Pracheen Arogya",
    status: "In Progress",
    period: { start: "2026" },
    skills: [],
    isExpanded: true,
    description: `Currently under development.`,
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=Pracheen+Arogya",
  },
  {
    id: "comment-category-classifier",
    title: "Comment Category Classifier",
    period: { start: "2026" },
    link: "https://github.com/Nikhil1m4/Comment-Category",
    skills: ["Python", "Streamlit", "LightGBM", "TF-IDF", "scikit-learn", "NLP"],
    isExpanded: true,
    description: `Multi-label Civil Comments classification web app.
- Built with **Python** and **Streamlit** using a **TF-IDF + LightGBM** serving model across seven independent Civil Comments categories
- Applies a 40% inference threshold to classify comments as Neutral or report flagged categories with model confidence scores`,
    logo: "https://api.dicebear.com/7.x/shapes/svg?seed=Comment+Category",
  },
];
