import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arun Kumar Singh | Full Stack Engineer",
  description: "Portfolio of Arun Kumar Singh — Full Stack Engineer building scalable products, workflow automation platforms and AI-powered applications.",
  keywords: ["Arun Kumar Singh", "Full Stack Engineer", "React", "Next.js", "TypeScript", "Node.js", "NestJS", "AI", "GenAI"],
  openGraph: { title: "Arun Kumar Singh | Full Stack Engineer", description: "Building scalable products, workflows and digital experiences.", type: "website" },
};
export const viewport: Viewport = { themeColor: "#080910", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
