import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono, Satisfy } from "next/font/google";
import "./globals.css";

const SITE_URL = "https://arunkumarsingh.netlify.app";
const SITE_TITLE = "Arun Kumar Singh | Full Stack Engineer & GenAI";
const SITE_DESCRIPTION =
  "Full Stack Engineer with 5+ years of experience building enterprise web platforms, workflow automation and AI-powered applications using Google Gemini, OpenAI APIs, LLM integrations and structured AI outputs, cloud architectures.";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const satisfy = Satisfy({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Arun Kumar Singh",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Arun Kumar Singh Portfolio",
  authors: [{ name: "Arun Kumar Singh", url: SITE_URL }],
  creator: "Arun Kumar Singh",
  publisher: "Arun Kumar Singh",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Arun Kumar Singh",
    "Full Stack Engineer",
    "Software Engineer",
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
    "GenAI",
    "System Design",
    "DAZN",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Arun Kumar Singh — Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF4EC" },
    { media: "(prefers-color-scheme: dark)", color: "#14100D" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable} ${satisfy.variable}`}
    >
      <body className="antialiased selection:bg-amber-300/40 selection:text-[var(--text-primary)]">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
