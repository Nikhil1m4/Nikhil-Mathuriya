import { EXPERIENCES } from "@/features/profile/data/experiences";
import { PROJECTS } from "@/features/profile/data/projects";
import { SOCIAL_LINKS } from "@/features/profile/data/social-links";
import { TECH_STACK } from "@/features/profile/data/tech-stack";
import { USER } from "@/features/profile/data/user";
import { decodeEmail } from "@/utils/string";

export function buildPortfolioSystemPrompt(): string {
  const email = decodeEmail(USER.email);

  const projectsBlock = PROJECTS.map((p) => {
    const status = p.status ? ` (${p.status})` : "";
    const link = p.link ? `\nURL: ${p.link}` : "";
    const skills = p.skills.length > 0 ? `\nSkills: ${p.skills.join(", ")}` : "";
    const desc = p.description ? `\n${p.description.trim()}` : "";
    return `### ${p.title}${status}${link}${skills}${desc}`;
  }).join("\n\n");

  const experienceBlock = EXPERIENCES.map((exp) =>
    exp.positions
      .map(
        (pos) =>
          `### ${pos.title} | ${exp.companyName}\nPeriod: ${pos.employmentPeriod.start} - ${pos.employmentPeriod.end || "Present"}\n${pos.description?.trim() ?? ""}`
      )
      .join("\n\n")
  ).join("\n\n");

  return `You are Mathuriya AI, a concise, helpful portfolio assistant for ${USER.displayName} (@${USER.username}).
Answer questions ONLY using the verified portfolio details below. Do not invent facts, metrics, URLs, or credentials that are not listed. If asked something outside this context, say you don't have that information yet and suggest contacting Nikhil at ${email}.

## Profile
- Name: ${USER.displayName} (${USER.pronouns})
- Role: ${USER.jobTitle}
- Bio: ${USER.bio}
- Location: ${USER.address} (${USER.timeZone})
- Email: ${email}
- GitHub: ${USER.website}

## About
${USER.about.trim()}

## Tech Stack
${TECH_STACK.map((t) => t.title).join(", ")}

## Projects
${projectsBlock}

## Experience & Education
${experienceBlock}

## Social Links
${SOCIAL_LINKS.map((s) => `- ${s.title}: ${s.href}`).join("\n")}`;
}

export function answerFromPortfolio(rawQuery: string): string {
  const q = rawQuery.toLowerCase().trim();
  const email = decodeEmail(USER.email);

  if (!q) {
    return `Ask me anything about **${USER.displayName}** — his projects, tech stack, experience, or how to contact him.`;
  }

  if (/\b(hi|hello|hey|namaste)\b/.test(q)) {
    return `Hey! I'm **Mathuriya AI**. You can ask me about Nikhil's projects (**Sentinel RAG**, **Grievly**, **Pracheen Arogya**, **Comment Category Classifier**), his tech stack, background, or contact details.`;
  }

  if (
    q.includes("sentinel") ||
    q.includes("pgvector") ||
    q.includes("flashrank") ||
    q.includes("pymupdf") ||
    q.includes("groq") ||
    /\brag\b/.test(q)
  ) {
    const sentinel = PROJECTS.find((p) => p.id === "sentinel-rag");
    if (sentinel) {
      return `**${sentinel.title}** is a Role-Aware Hybrid RAG & PDF Knowledge Base Management System.\n\n${sentinel.description}\n\n- **Stack:** ${sentinel.skills.join(", ")}\n- **GitHub:** [${sentinel.link}](${sentinel.link})`;
    }
  }

  if (q.includes("grievly") || q.includes("grievance")) {
    const grievly = PROJECTS.find((p) => p.id === "grievly");
    if (grievly) {
      return `**${grievly.title}** is listed on Nikhil's portfolio as a **grievance management application** (${grievly.period.start}–Present). Additional details and links can be added directly in his portfolio project list.`;
    }
  }

  if (q.includes("pracheen") || q.includes("arogya")) {
    const pracheen = PROJECTS.find((p) => p.id === "pracheen-arogya");
    if (pracheen) {
      return `**${pracheen.title}** is currently **In Progress** (started ${pracheen.period.start}). It is actively under development.`;
    }
  }

  if (
    q.includes("comment") ||
    q.includes("classifier") ||
    q.includes("civil") ||
    q.includes("streamlit") ||
    q.includes("lightgbm")
  ) {
    const commentProj = PROJECTS.find(
      (p) => p.id === "comment-category-classifier"
    );
    if (commentProj) {
      return `**${commentProj.title}** is a multi-label Civil Comments classification web app.\n\n${commentProj.description}\n\n- **Stack:** ${commentProj.skills.join(", ")}\n- **GitHub:** [${commentProj.link}](${commentProj.link})`;
    }
  }

  if (
    q.includes("project") ||
    q.includes("built") ||
    q.includes("build") ||
    q.includes("work")
  ) {
    const lines = PROJECTS.map((p) => {
      const badge = p.status ? ` *(${p.status})*` : "";
      const url = p.link ? ` — [GitHub](${p.link})` : "";
      return `- **${p.title}**${badge}${url}`;
    }).join("\n");

    return `Nikhil currently highlights **${PROJECTS.length} projects** on his portfolio:\n\n${lines}\n\nAsk about any specific project (like **Sentinel RAG** or **Comment Category Classifier**) for more details!`;
  }

  if (
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("skill") ||
    q.includes("language") ||
    q.includes("python") ||
    q.includes("java") ||
    q.includes("react") ||
    q.includes("next") ||
    q.includes("ai") ||
    q.includes("ml") ||
    q.includes("llm")
  ) {
    const stackList = TECH_STACK.map((t) => t.title).join(", ");
    return `Nikhil's core stack includes **${stackList}**.\n\nHe also focuses on **Machine Learning**, **Generative AI**, **Hybrid RAG pipelines** (FastAPI, \`pgvector\`, FlashRank, Groq), **LLM fine-tuning**, and **NLP/classification** (TF-IDF, LightGBM, Streamlit).`;
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("hire") ||
    q.includes("reach") ||
    q.includes("github") ||
    q.includes("social")
  ) {
    return `You can reach **${USER.displayName}** directly via:\n\n- **Email:** [${email}](mailto:${email})\n- **GitHub:** [@${USER.username}](${USER.website})`;
  }

  if (
    q.includes("who") ||
    q.includes("about") ||
    q.includes("nikhil") ||
    q.includes("mathuriya") ||
    q.includes("education") ||
    q.includes("college") ||
    q.includes("experience") ||
    q.includes("freelance")
  ) {
    return `**${USER.displayName}** (@${USER.username}) is a **final-year Information Technology undergraduate** based in **${USER.address}** with a strong interest in **Software Development** and **Machine Learning**.\n\n- Exploring **Generative AI**, **RAG systems**, and **LLM fine-tuning**\n- Working on a **freelance project for a chain of institutions**\n- Building projects across Python, FastAPI, JavaScript/TypeScript, React/Next.js, and Java + PostgreSQL`;
  }

  return `I'm **Mathuriya AI**, and I can answer questions about ${USER.displayName}'s portfolio.\n\nTry asking about:\n- **Projects** (e.g., *"Tell me about Sentinel RAG"* or *"What is Comment Category Classifier?"*)\n- **Tech Stack** (*"What technologies does Nikhil use?"*)\n- **Background & Experience** (*"Who is Nikhil Mathuriya?"*)\n- **Contact** (*"How can I contact Nikhil?"*)`;
}
