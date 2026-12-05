"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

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
    <header
      style={{
        backgroundColor: "var(--nav-bg)",
        borderColor: "var(--nav-border)",
        boxShadow: "var(--nav-shadow)",
      }}
      className="sticky top-0 z-40 border-b backdrop-blur-2xl transition-colors duration-300"
    >
      <div className="mx-auto flex h-16 max-w-[1220px] items-center justify-between px-4 sm:px-7">
        <a
          href="#home"
          onClick={() => setActiveHref("#home")}
          className="flex items-center gap-1.5 text-[17px] font-extrabold tracking-tight text-[var(--text-primary)] transition hover:opacity-85"
        >
          <span className="font-mono text-[var(--accent)]">&lt;/&gt;</span>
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
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -inset-x-1 -bottom-[2px] h-[2.5px] rounded-full bg-gradient-to-r from-[var(--accent-bright)] via-[var(--accent)] to-[var(--accent-strong)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Switch to Warm Light theme" : "Switch to Warm Dark theme"}
            className="neo-glass-pill inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[var(--text-primary)] sm:h-9 sm:w-9"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-[#e2ae79]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent)]" />
            )}
          </button>

          <a
            href="/resume/ArunKumarSingh_Resume_FullStack.pdf"
            target="_blank"
            rel="noreferrer"
            className="neo-glass-pill inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[12px]"
          >
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="neo-glass-pill inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-primary)] sm:h-9 sm:w-9 lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          style={{
            backgroundColor: "var(--nav-bg)",
            borderColor: "var(--nav-border)",
          }}
          className="border-t px-5 py-3 backdrop-blur-2xl lg:hidden"
        >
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
                    ? "bg-[var(--accent-soft-bg)] text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--accent-hover-bg)] hover:text-[var(--text-primary)]"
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
