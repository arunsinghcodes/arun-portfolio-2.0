"use client";

import { useEffect, useState } from "react";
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
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#070811]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-5 sm:px-7">
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="flex items-center gap-1.5 text-[17px] font-extrabold tracking-tight text-white"
        >
          <span className="font-mono text-purple-400">&lt;/&gt;</span>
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
                className={`relative py-1 text-[12.5px] font-medium transition-colors ${
                  isActive ? "text-white" : "text-[#a9a7bc] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-purple-400 to-violet-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-white transition hover:border-purple-400/60 hover:bg-purple-500/10"
          >
            <span>Download Résumé</span>
            <Download className="h-3.5 w-3.5 text-purple-300" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/[0.07] bg-[#090a15]/95 px-5 py-3 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveHref(item.href);
                  setMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  activeHref === item.href
                    ? "bg-purple-500/15 text-white"
                    : "text-[#b4b2c7] hover:bg-white/[0.04] hover:text-white"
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
