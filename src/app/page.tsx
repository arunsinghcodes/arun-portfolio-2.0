import fs from "node:fs";
import path from "node:path";
import Portfolio from "@/components/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arun Kumar Singh",
  url: "https://arunkumarsingh.netlify.app",
  email: "mailto:arunsinghsnd@gmail.com",
  jobTitle: "Software Engineer — Full Stack",
  worksFor: {
    "@type": "Organization",
    name: "DAZN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Lovely Professional University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/in/arun-singh1999/",
    "https://github.com/arunsinghcodes",
  ],

  keywords: [
    // Personal branding
    "Arun Kumar Singh",
    "Full Stack Engineer",
    "Software Engineer",

    // Frontend
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",

    // Backend & Cloud
    "Node.js",
    "NestJS",
    "Express.js",
    "AWS",
    "Docker",
    "Microservices",
    "System Design",

    // AI & GenAI
    "Artificial Intelligence",
    "Generative AI",
    "GenAI",
    "Large Language Models",
    "LLM Integration",
    "Google Gemini API",
    "OpenAI API",
    "Prompt Engineering",
    "Structured AI Outputs",
    "AI Application Development",
    "AI-powered Applications",
    "Human-in-the-loop AI",
    "AI-assisted Development",

    // AI developer tools
    "Google Antigravity",
    "GitHub Copilot",
    "Cursor",

    // Databases
    "PostgreSQL",
    "MongoDB",
  ],
};

export default function Home() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "profile.jpg"),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Portfolio hasProfilePhoto={hasProfilePhoto} />
    </>
  );
}
