"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#8c5c32]/15 bg-[#faf4ec]/80 shadow-[0_6px_28px_rgba(94,58,28,0.06)] backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-5 sm:px-7">
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="flex items-center gap-1.5 text-[17px] font-extrabold tracking-tight text-[#2d1e14] transition hover:opacity-85"
        >
          <span className="font-mono text-[#a4632d]">&lt;/&gt;</span>
          <span>ARUN.</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`relative py-1.5 text-[12.5px] font-semibold transition-colors ${
                  isActive ? "text-[#2d1e14]" : "text-[#7a6352] hover:text-[#2d1e14]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -inset-x-1 -bottom-[2px] h-[2.5px] rounded-full bg-gradient-to-r from-[#d49653] via-[#a4632d] to-[#6b3d18]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-[#2d1e14] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[12px]"
          >
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5 text-[#a4632d]" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="neo-glass-pill inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#2d1e14] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#8c5c32]/15 bg-[#faf4ec]/95 px-5 py-3 backdrop-blur-2xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-[13px] font-semibold transition ${
                  activeHref === item.href
                    ? "bg-[#f3dfc7] text-[#2d1e14]"
                    : "text-[#6d5442] hover:bg-[#f5e7d6]/60 hover:text-[#2d1e14]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
