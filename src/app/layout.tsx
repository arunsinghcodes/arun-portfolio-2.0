import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono, Satisfy } from "next/font/google";
import "./globals.css";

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
  title: "Arun Kumar Singh | Full Stack Engineer",
  description:
    "Portfolio of Arun Kumar Singh — Full Stack Engineer building scalable, reliable and AI-powered products.",
  keywords: [
    "Arun Kumar Singh",
    "Full Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "AWS",
    "AI",
    "GenAI",
  ],
  openGraph: {
    title: "Arun Kumar Singh | Full Stack Engineer",
    description: "Building scalable, reliable and AI-powered products.",
    type: "website",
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
