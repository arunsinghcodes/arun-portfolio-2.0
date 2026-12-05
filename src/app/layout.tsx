import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Arun Kumar Singh | Full Stack Engineer",
  description:
    "Portfolio of Arun Kumar Singh — Full Stack Engineer building scalable products, workflow automation platforms and AI-powered applications.",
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
    description: "Building scalable products, workflows and digital experiences.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070811",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-purple-500/30 selection:text-purple-100">
        {children}
      </body>
    </html>
  );
}
