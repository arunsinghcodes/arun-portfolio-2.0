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
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "AWS",
    "Docker",
    "Kubernetes",
    "Terraform",
    "PostgreSQL",
    "MongoDB",
    "Generative AI",
    "System Design",
  ],
};

export default function Home() {
  const hasProfilePhoto = fs.existsSync(
    path.join(process.cwd(), "public", "profile.jpg")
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
